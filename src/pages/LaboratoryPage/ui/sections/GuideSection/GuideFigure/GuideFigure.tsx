/* Гід у 3D поверх картинки guide.webp. Картинка лишається, доки модель не готова,
   і назавжди — без WebGL чи після збою. */

import { lazy, Suspense, useCallback, useMemo, useRef, useState } from "react";

import { useIdle } from "@/shared/lib/useIdle";
import guideImage from "@/assets/images/guide.webp";

import GuideErrorBoundary from "./GuideErrorBoundary";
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

  return (
    <div
      ref={stageRef}
      className={`${css.stage} ${isShown ? css.stageReady : ""} ${className}`}
    >
      <img src={guideImage} alt="Голосовий гід" className={css.fallback} />

      {canRender3D && isIdle && !hasFailed && (
        <GuideErrorBoundary onError={handleError}>
          <Suspense fallback={null}>
            <GuideScene
              className={css.scene}
              isActive={isActive}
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
