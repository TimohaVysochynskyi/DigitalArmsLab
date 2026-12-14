/* Окремий чанк: three/R3F вантажаться лише тоді, коли гід справді показується в 3D. */

import { Suspense, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";

import { StudioEnvironment } from "@/shared/Scene3D";

import SoldierModel from "./SoldierModel";
import { MAX_PIXEL_RATIO } from "./guide.config";

type GuideSceneProps = {
  className?: string;
  isActive: boolean;
  isTalking: boolean;
  onReady: () => void;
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

const GuideScene = ({ className, isActive, isTalking, onReady }: GuideSceneProps) => {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        frameloop="demand"
        dpr={[1, MAX_PIXEL_RATIO]}
        gl={{ alpha: true, antialias: true }}
        style={{ pointerEvents: "none" }}
      >
        <FrameloopGate isActive={isActive} />

        {/* Пресет study: рівне світло, як на рендері-картинці; showcase лишив би солдата
            силуетом у темряві. */}
        <Suspense fallback={null}>
          <StudioEnvironment preset="study" />
          <SoldierModel isTalking={isTalking} onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default GuideScene;
