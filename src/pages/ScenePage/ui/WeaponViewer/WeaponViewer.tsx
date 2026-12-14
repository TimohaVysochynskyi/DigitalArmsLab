/* Інтерактивна сцена однієї одиниці: власний <Canvas> (на відміну від глобального
   shared/Scene3D, тут потрібні події миші), спільне студійне світло, орбіта та кліпи. */

import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { StudioEnvironment } from "@/shared/Scene3D";
import Loader from "@/shared/Loader";
import type { FieldStripView } from "@/features/arsenal";
import WeaponModel from "./WeaponModel";
import ViewControls from "./ViewControls";
import { CAMERA_FAR, CAMERA_FOV, CAMERA_NEAR } from "./viewer.config";
import type { ModelProjection } from "./viewer.math";
import css from "./WeaponViewer.module.css";

type WeaponViewerProps = {
  className?: string;
  modelUrl: string;
  isDisassembled: boolean;
  /** Ціль кліпу покрокового розбирання, с; null — режим вимкнено. */
  fieldStripTime: number | null;
  /** Лічильник повтору кроків «Почати спочатку». */
  fieldStripRestart: number;
  autoRotate: boolean;
  resetSignal: number;
  /** Ракурс поточного кроку розбирання; null — дефолтний вид. */
  focusOrbit: FieldStripView | null;
  onAssemblyAvailable: (isAvailable: boolean) => void;
  onFieldStripAvailable: (isAvailable: boolean) => void;
  /** Ручне втручання користувача — привід зупинити автообертання. */
  onUserInteract: () => void;
};

const WeaponViewer = ({
  className = "",
  modelUrl,
  isDisassembled,
  fieldStripTime,
  fieldStripRestart,
  autoRotate,
  resetSignal,
  focusOrbit,
  onAssemblyAvailable,
  onFieldStripAvailable,
  onUserInteract,
}: WeaponViewerProps) => {
  const { active } = useProgress();
  const [projection, setProjection] = useState<ModelProjection | null>(null);

  return (
    <div
      className={`${css.viewer} ${className}`}
      onPointerDown={onUserInteract}
    >
      <Canvas
        className={css.canvas}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        camera={{
          position: [0, 0, 5],
          fov: CAMERA_FOV,
          near: CAMERA_NEAR,
          far: CAMERA_FAR,
        }}
        onCreated={({ gl }) => {
          gl.toneMappingExposure = 1.15;
        }}
      >
        <Suspense fallback={null}>
          <StudioEnvironment />
          <WeaponModel
            url={modelUrl}
            isDisassembled={isDisassembled}
            fieldStripTime={fieldStripTime}
            fieldStripRestart={fieldStripRestart}
            onAssemblyAvailable={onAssemblyAvailable}
            onFieldStripAvailable={onFieldStripAvailable}
            onMeasure={setProjection}
          />
        </Suspense>

        <ViewControls
          autoRotate={autoRotate}
          resetSignal={resetSignal}
          focusOrbit={focusOrbit}
          projection={projection}
        />
      </Canvas>

      {active && (
        <div className={css.loading}>
          <Loader />
        </div>
      )}
    </div>
  );
};

export default WeaponViewer;
