/* Підготовка 3D-моделей до вебу: з вихідних .glb у models-src/ робить ті, що їдуть у прод.

   Навіщо. Вихідні моделі носять текстури в PNG/JPEG. Такі текстури браузер РОЗПАКОВУЄ на
   CPU і кладе в пам'ять GPU нестисненими (RGBA8): на дві моделі це було ~96 МБ відеопам'яті
   і майже 6 секунд блокування головного потоку на середньому телефоні. KTX2/BasisU їде в GPU
   вже стисненим — без розпакування і в ~8 разів компактніше.

   Вихідні лежать ПОЗА public/: усе з public/ копіюється в dist як є, і оригінали (десятки МБ)
   їхали б у прод мертвою вагою.

   Прапорці:
     -tc        текстури → KTX2 з BasisU (ETC1S);
     -tq 9      якість кодування (1..10); нижче 9 на нормал-мапах видно бруд;
     -tl <N>    стеля роздільності (див. textureLimit нижче);
     -c         meshopt-стиснення геометрії (декодер уже підключений через drei).

   Draco. gltfpack не читає KHR_draco_mesh_compression. Єдина така модель (makarov) лежить
   у models-src/ уже розпакованою через `npx gltf-transform copy`.

   Інструмент. Потрібен НАТИВНИЙ gltfpack: npm-збірка йде без кодувальника BasisU.
   Один файл, нікуди не встановлюється:
     https://github.com/zeux/meshoptimizer/releases → gltfpack-windows.zip → tools/gltfpack.exe
   Тека tools/ у .gitignore, бо це бінарник під конкретну платформу. */

import { execFileSync } from "node:child_process";
import { existsSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { rotateGlbY } from "./rotate-glb.mjs";
import { sortTexturesBySource, stripMorphTargets } from "./strip-morph-targets.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sources = join(root, "models-src");
const output = join(root, "public", "models");

const GLTFPACK = process.env.GLTFPACK ?? join(root, "tools", "gltfpack.exe");

/* HomePage бере моделі зі стелею 1024: там АКМ і дрон ніколи не більші за ~1500px у кадрі,
   а 2048 коштували б учетверо дорожче на першому екрані.
   ScenePage — окремі збірки на 2048: там модель на весь в'юпорт і зум до ~3×. */
/* rotateY — доворот, який вшивається в готовий файл (див. rotate-glb.mjs). Потрібен лише
   там, де модель лежить у своєму .glb інакше, ніж решта: АКМ довший за інших на 90° по Y,
   і без цього довороту сцена не мала б спільного ракурсу для всіх одиниць. Стосується
   ТІЛЬКИ збірки для ScenePage: HomePage кадрує АКМ власною хореографією. */
/* stripTargets — HomePage не грає покроковий field_strip (SPEC-004), а кожен морф-таргет у three
   додає шар Float32-текстури, що будується на першому кадрі АКМ: 210 → ~400 мс на вході у
   Features (CPU×4). Тому її збірка — без таргетів fs_* і без цього кліпу. */
const MODELS = [
  {
    source: "akm",
    target: "akm.ktx2.glb",
    textureLimit: 1024,
    stripTargets: { prefix: "fs_", animations: ["field_strip"] },
  },
  { source: "mavic", target: "drone.ktx2.glb", textureLimit: 1024 },

  { source: "akm", target: "akm-2048.ktx2.glb", textureLimit: 2048, rotateY: -180 },
  { source: "mavic", target: "mavic-2048.ktx2.glb", textureLimit: 2048 },
  { source: "ar15", target: "ar15-2048.ktx2.glb", textureLimit: 2048 },
  { source: "makarov", target: "makarov-2048.ktx2.glb", textureLimit: 2048 },
  { source: "beretta-92", target: "beretta-92-2048.ktx2.glb", textureLimit: 2048 },
  { source: "f1", target: "f1-2048.ktx2.glb", textureLimit: 2048 },
  { source: "m67", target: "m67-2048.ktx2.glb", textureLimit: 2048 },
  { source: "fpv", target: "fpv-2048.ktx2.glb", textureLimit: 2048 },

  { source: "soldier", target: "soldier.ktx2.glb", textureLimit: 1024 },
];

const mb = (path) => (statSync(path).size / 1048576).toFixed(2);

if (!existsSync(GLTFPACK)) {
  console.error(
    `Не знайдено gltfpack: ${GLTFPACK}\n` +
      "Завантаж нативну збірку (див. коментар угорі файлу) або вкажи шлях у GLTFPACK.",
  );
  process.exit(1);
}

for (const { source, target, textureLimit, rotateY, stripTargets } of MODELS) {
  const original = join(sources, `${source}.glb`);
  const to = join(output, target);

  if (!existsSync(original)) {
    console.error(`Немає вихідної моделі: ${original}`);
    process.exit(1);
  }

  const from = stripTargets ? join(tmpdir(), `dal-${target}.src.glb`) : original;
  if (stripTargets) {
    await stripMorphTargets(original, from, stripTargets.prefix, stripTargets.animations);
  }

  process.stdout.write(`${target}: ${mb(original)} МБ → `);
  try {
    execFileSync(
      GLTFPACK,
      ["-i", from, "-o", to, "-tc", "-tq", "9", "-tl", String(textureLimit), "-c"],
      { stdio: ["ignore", "ignore", "inherit"] },
    );
  } finally {
    if (stripTargets) rmSync(from, { force: true });
  }
  if (stripTargets) sortTexturesBySource(to);
  if (rotateY) rotateGlbY(to, rotateY);
  console.log(`${mb(to)} МБ${rotateY ? `, доворот ${rotateY}°` : ""}`);
}
