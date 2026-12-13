/* Копія .glb без морф-таргетів за префіксом імені і без кліпів, що їх анімують.
   Потрібна HomePage: field_strip там не грається, а кожен таргет у three — ще один шар
   Float32-текстури морфів, що будується на першому кадрі появи моделі. */

import { NodeIO } from "@gltf-transform/core";

export const stripMorphTargets = async (from, to, prefix, dropAnimations) => {
  const io = new NodeIO();
  const doc = await io.read(from);
  const root = doc.getRoot();

  for (const animation of root.listAnimations()) {
    if (dropAnimations.includes(animation.getName())) animation.dispose();
  }

  for (const mesh of root.listMeshes()) {
    const primitives = mesh.listPrimitives();
    const names = mesh.getExtras().targetNames ?? primitives[0]?.listTargets().map((t) => t.getName());
    if (!names?.some((n) => n.startsWith(prefix))) continue;

    const keep = names.flatMap((n, i) => (n.startsWith(prefix) ? [] : [i]));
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

    const done = new Set();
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
