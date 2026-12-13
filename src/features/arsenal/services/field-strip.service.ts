/* Бекенду немає — повертаємо mock із /model. */

import { FIELD_STRIP_MOCK } from "../model/field-strip.mock";
import type { FieldStripStep, WeaponId } from "../model/arsenal.types";

export const getFieldStripSteps = async (
  id: string,
): Promise<FieldStripStep[] | null> => {
  return FIELD_STRIP_MOCK[id as WeaponId] ?? null;
};
