/* Окремий чанк: three/R3F вантажаться лише тоді, коли гід справді показується в 3D. */

import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";

import { StudioEnvironment } from "@/shared/Scene3D";

import SoldierModel from "./SoldierModel";
import { MAX_PIXEL_RATIO } from "./guide.config";

type GuideSceneProps = {
  className?: string;
  isActive: boolean;
  isPlaying: boolean;
  isTalking: boolean;
  onReady: () => void;
  onContextLost: () => void;
};

/* Канвас у режимі demand: кадри є, лише поки їх просимо. Проп frameloop у рантаймі
   не перемикається (див. FrameloopGate у shared/Scene3D). */
const FrameloopGate = ({ isActive }: { isActive: boolean }) => {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!isActive) return;

    let frame = requestAnimationFrame(function tick() {
      invalidate();
      frame = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(frame);
  }, [isActive, invalidate]);

  return null;
};

/** Втрачений контекст (тиск на пам'ять на телефоні) — назад до картинки. */
const ContextLossWatcher = ({ onLost }: { onLost: () => void }) => {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [canvas, onLost]);

  return null;
};

const GuideScene = ({
  className,
  isActive,
  isPlaying,
  isTalking,
  onReady,
  onContextLost,
}: GuideSceneProps) => {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        frameloop="demand"
        dpr={[1, MAX_PIXEL_RATIO]}
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: "none" }}
      >
        <FrameloopGate isActive={isActive} />
        <ContextLossWatcher onLost={onContextLost} />

        {/* Пресет study: рівне світло; showcase лишив би солдата силуетом у темряві.
            guide.webp знята саме з цієї сцени. */}
        <Suspense fallback={null}>
          <StudioEnvironment preset="study" />
          <SoldierModel
            isPlaying={isPlaying}
            isTalking={isTalking}
            onReady={onReady}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default GuideScene;
