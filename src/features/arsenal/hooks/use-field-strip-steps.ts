import { useEffect, useState } from "react";

import { getFieldStripSteps } from "../services/field-strip.service";
import type { FieldStripStep } from "../model/arsenal.types";

/** Кроки неповного розбирання; null — у одиниці покрокового режиму немає. */
export const useFieldStripSteps = (id: string | undefined) => {
  const [data, setData] = useState<FieldStripStep[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    let isActual = true;

    const loadSteps = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const steps = await getFieldStripSteps(id);
        if (isActual) setData(steps);
      } catch {
        if (isActual) {
          setData(null);
          setError("Не вдалося завантажити кроки розбирання");
        }
      } finally {
        if (isActual) setIsLoading(false);
      }
    };

    void loadSteps();

    return () => {
      isActual = false;
    };
  }, [id]);

  if (!id) return { data: null, isLoading: false, error: null };

  return { data, isLoading, error };
};
