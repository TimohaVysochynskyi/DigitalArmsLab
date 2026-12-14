/* Гід у 3D поверх картинки guide.webp — знімка першого кадру цієї ж сцени, тож підміна
   непомітна. Картинка лишається, доки модель не готова, і назавжди — без WebGL чи
   після збою. */

import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TransitionEvent,
} from "react";

import { useIdle } from "@/shared/lib/useIdle";
import guideImage from "@/assets/images/guide.webp";

import GuideErrorBoundary from "./GuideErrorBoundary";
import { REVEAL_FALLBACK_MS } from "./guide.config";
import { supportsWebGL } from "./supportsWebGL";
import { useStageActivity } from "./useStageActivity";
import css from "./GuideFigure.module.css";

const GuideScene = lazy(() => import("./GuideScene"));

type GuideFigureProps = {
  className?: string;
  isTalking: boolean;
};

const GuideFigure = ({ className = "", isTalking }: GuideFigureProps) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const isActive = useStageActivity(stageRef);
  // Сторінка спершу малюється з картинкою, 3D-чанк — коли браузер звільниться.
  const isIdle = useIdle();
  // Пробний контекст теж не безкоштовний — лише після простою.
  const canRender3D = useMemo(() => isIdle && supportsWebGL(), [isIdle]);
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const handleReady = useCallback(() => setIsReady(true), []);
  const handleError = useCallback(() => setHasFailed(true), []);

  const isShown = isReady && !hasFailed;

  /* Модель оживає лише після кросфейду: доти на канвасі той самий кадр, що й на
     картинці. Таймер — якщо transitionend не прийде (переходи вимкнено). */
  const [isRevealed, setIsRevealed] = useState(false);

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (isShown && event.propertyName === "opacity") setIsRevealed(true);
  };

  useEffect(() => {
    if (!isShown) return;

    const timer = window.setTimeout(() => setIsRevealed(true), REVEAL_FALLBACK_MS);
    return () => window.clearTimeout(timer);
  }, [isShown]);

  return (
    <div
      ref={stageRef}
      className={`${css.stage} ${isShown ? css.stageReady : ""} ${className}`}
      onTransitionEnd={handleTransitionEnd}
    >
      <img src={guideImage} alt="Голосовий гід" className={css.fallback} />

      {canRender3D && isIdle && !hasFailed && (
        <GuideErrorBoundary onError={handleError}>
          <Suspense fallback={null}>
            <GuideScene
              className={css.scene}
              isActive={isActive}
              isPlaying={isRevealed}
              isTalking={isTalking}
              onReady={handleReady}
              onContextLost={handleError}
            />
          </Suspense>
        </GuideErrorBoundary>
      )}
    </div>
  );
};

export default GuideFigure;
