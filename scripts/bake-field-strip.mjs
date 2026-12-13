/* Запікає в models-src/akm.glb кліп field_strip — покрокове неповне розбирання АКМ.

   Розбирання в моделі — один морф-таргет "Key 1" (вага 1 = зібраний, 0 = розібраний).
   Його дельти розкладаються на 7 жорстких груп (деталей). Скрипт додає по таргету на групу
   з тими самими дельтами + окремий таргет затвора, що спершу їде разом із рамою.
   Нові таргети в зібраному стані мають вагу 1, тож base + Σ = base + Key 1; крок k опускає
   ваги своєї деталі 1 → 0. Старі кліпи отримують нулі на нових таргетах і не змінюються.

   Порядок — §4.4.2 посібника «Вогнева підготовка працівника Національної поліції України»
   (ЛьвДУВС, 2018, с. 60). Пенала в моделі немає, тому кроків 7.

   Запуск: node scripts/bake-field-strip.mjs, далі npm run models. Повторний запуск нічого не міняє. */

import { NodeIO } from "@gltf-transform/core";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const FILE = join(dirname(fileURLToPath(import.meta.url)), "..", "models-src", "akm.glb");
const CLIP = "field_strip";
const FPS = 30;
const CLUSTER_TOLERANCE = 0.02;
const MATCH_TOLERANCE = 0.05;

/* vec — зсув Key 1 у локальних осях меша (виміряно на файлі), лише щоб назвати групи. */
const PARTS = {
  magazine: [-0.469, -0.332, 0.569],
  rod: [-0.499, -0.059, 0.389],
  cover: [-0.001, 1.043, -0.496],
  recoil: [0.723, 0.568, 0.026],
  carrier: [-0.958, 1.218, -0.265],
  bolt: [-0.951, 0.434, 0.021],
  gas_tube: [0.686, -0.196, -0.346],
};

/* Нові таргети в порядку додавання. */
const TARGETS = [
  "fs_magazine",
  "fs_rod",
  "fs_cover",
  "fs_recoil",
  "fs_carrier",
  "fs_bolt_with_carrier",
  "fs_bolt",
  "fs_gas_tube",
];

/* Кроки кліпу: які таргети гасне крок. */
const STEPS = [
  ["fs_magazine"],
  ["fs_rod"],
  ["fs_cover"],
  ["fs_recoil"],
  ["fs_carrier", "fs_bolt_with_carrier"],
  ["fs_bolt"],
  ["fs_gas_tube"],
];

const fail = (message) => {
  console.error(`bake-field-strip: ${message}`);
  process.exit(1);
};

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const smoothstep = (x) => x * x * (3 - 2 * x);

const io = new NodeIO();
const doc = await io.read(FILE);
const root = doc.getRoot();

if (root.listAnimations().some((a) => a.getName() === CLIP)) {
  console.log(`${CLIP} уже є в ${FILE} — нічого не змінено.`);
  process.exit(0);
}

const nodes = root.listNodes().filter((n) => n.getMesh()?.listPrimitives()[0]?.listTargets().length);
if (nodes.length !== 1) fail(`очікувався один вузол із морф-таргетами, знайдено ${nodes.length}`);
const node = nodes[0];
const mesh = node.getMesh();
const primitives = mesh.listPrimitives();
if (primitives.some((p) => p.listTargets().length !== 1)) {
  fail("очікувався рівно один таргет (Key 1) у кожному примітиві");
}

/* Кластеризація вершин за вектором зсуву Key 1. */
const clusters = [];
const membership = primitives.map((prim) => {
  const delta = prim.listTargets()[0].getAttribute("POSITION");
  const owner = new Int8Array(delta.getCount()).fill(-1);
  const d = [0, 0, 0];
  for (let v = 0; v < delta.getCount(); v++) {
    delta.getElement(v, d);
    if (Math.hypot(...d) < 1e-6) continue;
    let index = clusters.findIndex((c) => dist(c.seed, d) < CLUSTER_TOLERANCE);
    if (index < 0) index = clusters.push({ seed: [...d], count: 0 }) - 1;
    clusters[index].count++;
    owner[v] = index;
  }
  return owner;
});

const diagnostics = () =>
  clusters.map((c) => `  (${c.seed.map((x) => x.toFixed(3)).join(", ")}) — ${c.count} вершин`).join("\n");

if (clusters.length !== Object.keys(PARTS).length) {
  fail(`очікувалось ${Object.keys(PARTS).length} груп, знайдено ${clusters.length}:\n${diagnostics()}`);
}

const clusterOf = {};
for (const [part, vec] of Object.entries(PARTS)) {
  const matches = clusters.flatMap((c, i) => (dist(c.seed, vec) < MATCH_TOLERANCE ? [i] : []));
  if (matches.length !== 1) fail(`група «${part}» не впізнана однозначно:\n${diagnostics()}`);
  clusterOf[part] = matches[0];
}

/* Вектор рами — середній зсув її вершин (рама жорстка). */
const carrierVec = [0, 0, 0];
primitives.forEach((prim, pi) => {
  const delta = prim.listTargets()[0].getAttribute("POSITION");
  const d = [0, 0, 0];
  membership[pi].forEach((owner, v) => {
    if (owner !== clusterOf.carrier) return;
    delta.getElement(v, d);
    for (let k = 0; k < 3; k++) carrierVec[k] += d[k];
  });
});
for (let k = 0; k < 3; k++) carrierVec[k] /= clusters[clusterOf.carrier].count;

const SINGLE = {
  fs_magazine: "magazine",
  fs_rod: "rod",
  fs_cover: "cover",
  fs_recoil: "recoil",
  fs_carrier: "carrier",
  fs_gas_tube: "gas_tube",
};

const buffer = root.listBuffers()[0];

primitives.forEach((prim, pi) => {
  const key = prim.listTargets()[0];
  const keyPosition = key.getAttribute("POSITION").getArray();
  const keyNormal = key.getAttribute("NORMAL")?.getArray();
  const owner = membership[pi];
  const count = owner.length;
  const bolt = clusterOf.bolt;

  for (const name of TARGETS) {
    const position = new Float32Array(count * 3);
    const normal = new Float32Array(count * 3);
    for (let v = 0; v < count; v++) {
      const o = owner[v];
      for (let k = 0; k < 3; k++) {
        const i = 3 * v + k;
        if (name in SINGLE) {
          if (o !== clusterOf[SINGLE[name]]) continue;
          position[i] = keyPosition[i];
          if (keyNormal) normal[i] = keyNormal[i];
        } else if (o === bolt) {
          /* fs_bolt_with_carrier + fs_bolt = Key 1 для вершин затвора. */
          if (name === "fs_bolt_with_carrier") {
            position[i] = carrierVec[k];
          } else {
            position[i] = keyPosition[i] - carrierVec[k];
            if (keyNormal) normal[i] = keyNormal[i];
          }
        }
      }
    }

    const target = doc.createPrimitiveTarget(name);
    /* Sparse — щоб нулі не роздували вихідний файл; для щільних груп він лише більший. */
    const accessor = (array) =>
      doc
        .createAccessor()
        .setType("VEC3")
        .setArray(array)
        .setSparse(array.filter((x) => x !== 0).length * 2 < array.length)
        .setBuffer(buffer);
    target.setAttribute("POSITION", accessor(position));
    if (keyNormal) target.setAttribute("NORMAL", accessor(normal));
    prim.addTarget(target);
  }
});

const oldCount = 1;
const newCount = oldCount + TARGETS.length;
mesh.setWeights([...mesh.getWeights(), ...TARGETS.map(() => 0)]);
const extras = mesh.getExtras();
if (Array.isArray(extras.targetNames)) {
  mesh.setExtras({ ...extras, targetNames: [...extras.targetNames, ...TARGETS] });
}

/* Старі кліпи: у кожен ключ дописуються нулі для нових таргетів. */
const rewritten = new Set();
for (const animation of root.listAnimations()) {
  for (const channel of animation.listChannels()) {
    if (channel.getTargetPath() !== "weights" || channel.getTargetNode() !== node) continue;
    const output = channel.getSampler().getOutput();
    if (rewritten.has(output)) continue;
    rewritten.add(output);
    const old = output.getArray();
    const tuples = old.length / oldCount;
    const next = new Float32Array(tuples * newCount);
    for (let t = 0; t < tuples; t++) next[t * newCount] = old[t];
    output.setArray(next);
  }
}

/* field_strip: 7 кроків × 1 с, усередині кроку smoothstep. */
const frames = STEPS.length * FPS + 1;
const times = new Float32Array(frames);
const weights = new Float32Array(frames * newCount);
for (let f = 0; f < frames; f++) {
  const t = f / FPS;
  times[f] = t;
  STEPS.forEach((step, s) => {
    const w = 1 - smoothstep(Math.min(1, Math.max(0, t - s)));
    for (const name of step) weights[f * newCount + oldCount + TARGETS.indexOf(name)] = w;
  });
}

const sampler = doc
  .createAnimationSampler()
  .setInput(doc.createAccessor().setType("SCALAR").setArray(times).setBuffer(buffer))
  .setOutput(doc.createAccessor().setType("SCALAR").setArray(weights).setBuffer(buffer))
  .setInterpolation("LINEAR");
const channel = doc.createAnimationChannel().setTargetNode(node).setTargetPath("weights").setSampler(sampler);
doc.createAnimation(CLIP).addSampler(sampler).addChannel(channel);

await io.write(FILE, doc);

console.log(
  `${CLIP}: ${STEPS.length} кроків × 1 с, +${TARGETS.length} таргетів, ` +
    `переписано семплерів: ${rewritten.size}. Групи:\n${diagnostics()}`,
);
