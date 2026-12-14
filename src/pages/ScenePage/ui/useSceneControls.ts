/* Стан керування сценою: дравер, розбирання, покроковий режим, автообертання та сигнал
   скидання виду. Кнопка виду: перший клік — плавне повернення в дефолт + повільне
   обертання, повторний — зупинка; будь-яке ручне обертання теж зупиняє. */

import { useCallback, useState } from "react";

export const useSceneControls = (weaponId: string | undefined) => {
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isDisassembled, setIsDisassembled] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [hasAssembly, setHasAssembly] = useState(false);
  const [hasFieldStrip, setHasFieldStrip] = useState(false);
  /** Індекс поточного кроку покрокового режиму; null — режим вимкнено. */
  const [stripStep, setStripStep] = useState<number | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [stripRestart, setStripRestart] = useState(0);
  const [shownWeaponId, setShownWeaponId] = useState(weaponId);

  // Скидання стану при переході на іншу одиницю — під час рендера, без ефекту.
  if (shownWeaponId !== weaponId) {
    setShownWeaponId(weaponId);
    setIsInfoOpen(false);
    setIsDisassembled(false);
    setIsAutoRotating(false);
    setHasAssembly(false);
    setHasFieldStrip(false);
    setStripStep(null);
  }

  const toggleInfo = useCallback(() => setIsInfoOpen((prev) => !prev), []);
  const closeInfo = useCallback(() => setIsInfoOpen(false), []);
  const toggleAssembly = useCallback(
    () => setIsDisassembled((prev) => !prev),
    [],
  );
  const stopAutoRotate = useCallback(() => setIsAutoRotating(false), []);

  // Режим кроків завжди закінчується зібраною моделлю, тож тогл розбирання скидаємо.
  const toggleFieldStrip = useCallback(() => {
    setIsDisassembled(false);
    setStripStep((prev) => (prev === null ? 0 : null));
  }, []);

  const restartFieldStrip = useCallback(() => {
    setStripStep(0);
    setStripRestart((signal) => signal + 1);
  }, []);

  const resetView = useCallback(() => {
    if (isAutoRotating) {
      setIsAutoRotating(false);
      return;
    }

    setIsAutoRotating(true);
    setResetSignal((signal) => signal + 1);
  }, [isAutoRotating]);

  return {
    isInfoOpen,
    toggleInfo,
    closeInfo,
    isDisassembled,
    toggleAssembly,
    hasAssembly,
    setHasAssembly,
    hasFieldStrip,
    setHasFieldStrip,
    stripStep,
    setStripStep,
    toggleFieldStrip,
    stripRestart,
    restartFieldStrip,
    isAutoRotating,
    resetView,
    stopAutoRotate,
    resetSignal,
  };
};
