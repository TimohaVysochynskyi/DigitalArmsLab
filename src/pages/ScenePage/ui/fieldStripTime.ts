import type { FieldStripStep } from "@/features/arsenal";

/* Час кліпу, у якому має стояти модель на кроці index: межа останнього кроку з анімацією.
   Текстовий крок (clipEnd: null) лишає позу попереднього. */
export const fieldStripTime = (steps: FieldStripStep[], index: number) => {
  for (let i = index; i >= 0; i--) {
    const clipEnd = steps[i]?.clipEnd;
    if (clipEnd != null) return clipEnd;
  }

  return 0;
};
