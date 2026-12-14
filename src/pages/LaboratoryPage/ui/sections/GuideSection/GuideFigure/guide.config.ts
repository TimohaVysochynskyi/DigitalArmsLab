export const GUIDE_MODEL_URL = "/models/soldier.ktx2.glb";

export const IDLE_CLIP = "Idle";
export const TALK_CLIP = "Talking";

/** Тривалість кросфейду Idle ↔ Talking, с. */
export const CROSSFADE = 0.4;

/** Після паузи (вкладка схована, секція поза екраном) кліп не перескакує вперед. */
export const MAX_FRAME_DELTA = 0.1;

export const MAX_PIXEL_RATIO = 1.5;

/** Запас на кросфейд картинка → 3D (0.4 с у CSS), якщо transitionend не прийде. */
export const REVEAL_FALLBACK_MS = 1000;

export const CAMERA_FOV = 24;

/** Аспект guide.webp (810×1800): картинка — знімок цього ж кадру. Змінили кадр,
    світло чи матеріали — перезняти картинку. Ширший за кадр пози Idle, тож кадр
    обмежує висота (поля нижче). */
export const POSTER_ASPECT = 9 / 20;

/* Шолом майже під верхнім краєм, низ черевиків зрізано. Частки — від зросту моделі. */
export const FRAME_TOP_MARGIN = 0.02;
export const FRAME_BOTTOM_CROP = 0.03;
/** Запас під жести Talking: ліва рука сягає ~15% за півширину пози Idle. Менше ~0.08 —
    на телефоні (канвас = постер) руки обрізаються; більше ~0.09 — кадр обмежить
    ширина й фігура зменшиться. */
export const FRAME_SIDE_MARGIN = 0.085;

/** Кожна N-та вершина: точний обхід скінованого меша (37 тис.) — ~20 мс на кадрі появи. */
export const BOUNDS_VERTEX_STRIDE = 8;

/** Камера трохи вище середини кадру — як на картинці, видно верх шолома. */
export const CAMERA_ELEVATION = 0.12;

/* Без normalScale/roughnessBoost: tuneMaterials множить їх на місці, а сцена з кешу
   useGLTF — кожне повернення на /lab послаблювало б рельєф ще раз. */
export const MATERIALS = { envMapIntensity: 0.6 };
