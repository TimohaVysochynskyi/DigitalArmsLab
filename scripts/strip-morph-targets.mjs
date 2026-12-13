/* Копія .glb без морф-таргетів за префіксом імені і без вказаних кліпів (див. stripTargets
   у prepare-models.mjs). */

import { readFileSync, writeFileSync } from "node:fs";
import { NodeIO } from "@gltf-transform/core";

export const stripMorphTargets = async (from, to, prefix, dropAnimations) => {
  const io = new NodeIO();
  const doc = await io.read(from);
  const root = doc.getRoot();

  for (const animation of root.listAnimations()) {
    if (!dropAnimations.includes(animation.getName())) continue;
    animation.listChannels().forEach((c) => c.dispose());
    animation.listSamplers().forEach((s) => s.dispose());
    animation.dispose();
  }

  const done = new Set();
  for (const mesh of root.listMeshes()) {
    const primitives = mesh.listPrimitives();
    const names = mesh.getExtras().targetNames ?? primitives[0]?.listTargets().map((t) => t.getName());
    if (!names?.some((n) => n.startsWith(prefix))) continue;

    const keep = names.flatMap((n, i) => (n.startsWith(prefix) ? [] : [i]));
    if (!keep.length) throw new Error(`усі таргети меша «${mesh.getName()}» мають префікс ${prefix}`);
    for (const prim of primitives) {
      prim.listTargets().forEach((target, i) => {
        if (!keep.includes(i)) target.dispose();
      });
    }
    const weights = mesh.getWeights();
    if (weights.length) mesh.setWeights(keep.map((i) => weights[i]));
    if (mesh.getExtras().targetNames) {
      mesh.setExtras({ ...mesh.getExtras(), targetNames: keep.map((i) => names[i]) });
    }

    for (const node of root.listNodes().filter((n) => n.getMesh() === mesh)) {
      for (const animation of root.listAnimations()) {
        for (const channel of animation.listChannels()) {
          if (channel.getTargetNode() !== node || channel.getTargetPath() !== "weights") continue;
          const output = channel.getSampler().getOutput();
          if (done.has(output)) continue;
          done.add(output);
          const old = output.getArray();
          if (old.length % names.length) throw new Error(`ваги «${animation.getName()}» не кратні таргетам`);
          const tuples = old.length / names.length;
          const next = new Float32Array(tuples * keep.length);
          for (let t = 0; t < tuples; t++) {
            keep.forEach((i, k) => (next[t * keep.length + k] = old[t * names.length + i]));
          }
          output.setArray(next);
        }
      }
    }
  }

  for (const accessor of root.listAccessors()) {
    if (!accessor.listParents().some((p) => p !== root)) accessor.dispose();
  }

  await io.write(to, doc);
};

/* Перезапис через gltf-transform переставляє текстури, і gltfpack зберігає цю перестановку.
   Повертаємо порядок «текстура i → зображення i», як у збірці з вихідного файлу. */
export const sortTexturesBySource = (file) => {
  const glb = readFileSync(file);
  const jsonLength = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + jsonLength).toString("utf8"));
  const source = (t) => t.extensions?.KHR_texture_basisu?.source ?? t.source;
  const order = json.textures.map((_, i) => i).sort((a, b) => source(json.textures[a]) - source(json.textures[b]));
  if (order.every((v, i) => v === i)) return;

  const remap = Object.fromEntries(order.map((old, i) => [old, i]));
  json.textures = order.map((i) => json.textures[i]);
  const walk = (value, key = "") => {
    if (!value || typeof value !== "object") return;
    if (key.endsWith("Texture") && typeof value.index === "number") value.index = remap[value.index];
    for (const [k, v] of Object.entries(value)) walk(v, k);
  };
  json.materials?.forEach((m) => walk(m));

  let text = JSON.stringify(json);
  while (Buffer.byteLength(text) % 4) text += " ";
  const chunk = Buffer.from(text, "utf8");
  const binary = glb.subarray(20 + jsonLength);
  const out = Buffer.alloc(20 + chunk.length + binary.length);
  glb.copy(out, 0, 0, 20);
  out.writeUInt32LE(out.length, 8);
  out.writeUInt32LE(chunk.length, 12);
  chunk.copy(out, 20);
  binary.copy(out, 20 + chunk.length);
  writeFileSync(file, out);
};
