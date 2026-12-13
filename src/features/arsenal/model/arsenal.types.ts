export type WeaponCategoryId = string;

export type WeaponId =
  | "akm"
  | "ar15"
  | "makarov"
  | "beretta-92"
  | "f1"
  | "m67"
  | "fpv"
  | "mavic";

export type WeaponCategory = {
  id: WeaponCategoryId;
  name: string;
};

export type Weapon = {
  id: WeaponId;
  categoryId: WeaponCategoryId;
  name: string;
  country: string;
  year: number;
  image: string;
  /** Шлях до .glb у /public/models. */
  modelUrl: string;
  /** Озвучка голосового гіда. Немає — плеєр показується неактивним. */
  audioUrl?: string;
};

export type WeaponSpec = {
  aspect: string;
  value: string;
};

export type WeaponDetails = {
  /** Короткий опис; порожній рядок — секцію не показуємо. */
  summary: string;
  /** Принцип роботи. */
  operation: string;
  specs: WeaponSpec[];
  sources: string[];
};

export type WeaponDetail = Weapon & {
  details: WeaponDetails;
};

export type ArsenalData = {
  categories: WeaponCategory[];
  /** Порядок = порядок categories: зброя однієї категорії йде поспіль. */
  weapons: Weapon[];
};

/** Орбіта камери (сферичні кути, радіани) — та сама система, що й DEFAULT_ORBIT сцени. */
export type FieldStripView = {
  theta: number;
  phi: number;
};

/** Крок покрокового (неповного) розбирання. */
export type FieldStripStep = {
  title: string;
  description: string;
  /** Час кліпу `field_strip`, у якому крок завершено; null — крок без анімації. */
  clipEnd: number | null;
  /** Пояснення, чому крок не показано в моделі. */
  note?: string;
  /** Ракурс, з якого деталь кроку видно; немає — дефолтний вид. */
  view?: FieldStripView;
};
