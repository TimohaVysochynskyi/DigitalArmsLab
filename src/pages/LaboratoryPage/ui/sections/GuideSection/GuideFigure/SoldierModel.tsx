/* Солдат-гід. Рух — лише запечені кліпи glb: Idle і Talking грають по колу разом,
   а розмова керує їхніми вагами (кросфейд без стрибка пози). До появи стоїть у
   першій позі Idle — саме вона знята на guide.webp. */

import { useEffect, useLayoutEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AnimationMixer,
  MathUtils,
  type Box3,
  type AnimationAction,
  type PerspectiveCamera,
} from "three";

import { useGltfModel, useTunedMaterials } from "@/shared/Scene3D";

import { frameCamera } from "./frameCamera";
import { skinnedBounds } from "./skinnedBounds";
import {
  CROSSFADE,
  GUIDE_MODEL_URL,
  IDLE_CLIP,
  MATERIALS,
  MAX_FRAME_DELTA,
  TALK_CLIP,
} from "./guide.config";

type Rig = {
  mixer: AnimationMixer;
  idle: AnimationAction | null;
  talk: AnimationAction | null;
};

type SoldierModelProps = {
  isPlaying: boolean;
  isTalking: boolean;
  onReady: () => void;
};

const SoldierModel = ({ isPlaying, isTalking, onReady }: SoldierModelProps) => {
  const { scene, animations } = useGltfModel(GUIDE_MODEL_URL);
  useTunedMaterials(scene, MATERIALS);

  const gl = useThree((state) => state.gl);
  // Компілювати треба всю сцену: програма залежить від світла й оточення.
  const stage = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const size = useThree((state) => state.size);

  /* Міксер живе в ефекті, а не в useMemo: клінап скидає кеш дій, і в StrictMode
     повторний монтаж мусить зібрати їх наново. */
  const rig = useRef<Rig | null>(null);
  /** Вага Talking: 0 — спокій, 1 — розповідь. */
  const talkWeight = useRef(0);
  const bounds = useRef<Box3 | null>(null);

  // Габарит — у першій позі Idle: вона й визначає кадр.
  useLayoutEffect(() => {
    const mixer = new AnimationMixer(scene);
    const action = (name: string): AnimationAction | null => {
      const clip = animations.find((item) => item.name === name);
      return clip ? mixer.clipAction(clip) : null;
    };
    const idle = action(IDLE_CLIP);
    const talk = action(TALK_CLIP);

    idle?.setEffectiveWeight(1).play();
    talk?.setEffectiveWeight(0).play();
    talkWeight.current = 0;

    mixer.update(0);
    scene.updateMatrixWorld(true);
    bounds.current = skinnedBounds(scene);
    rig.current = { mixer, idle, talk };

    return () => {
      rig.current = null;
      mixer.stopAllAction();
      mixer.uncacheRoot(scene);
    };
  }, [animations, scene]);

  useLayoutEffect(() => {
    if (bounds.current && size.height > 0) {
      frameCamera(camera, bounds.current, size.width / size.height);
    }
  }, [camera, size]);

  // Шейдери компілюються паралельно, поки видно картинку, — не на кадрі появи.
  useEffect(() => {
    let isCurrent = true;

    gl.compileAsync(stage, camera)
      .catch(() => undefined)
      .then(() => {
        if (isCurrent) onReady();
      });

    return () => {
      isCurrent = false;
    };
  }, [gl, stage, camera, onReady]);

  useFrame((_, delta) => {
    if (!rig.current || !isPlaying) return;

    const { mixer, idle, talk } = rig.current;
    const step = Math.min(delta, MAX_FRAME_DELTA);

    if (talk) {
      const weight = talkWeight.current;
      const next = MathUtils.clamp(
        weight + (isTalking ? step : -step) / CROSSFADE,
        0,
        1,
      );

      // Розповідь починається з першого жесту, а не з середини кліпу.
      if (weight === 0 && next > 0) talk.reset();

      talkWeight.current = next;
      talk.setEffectiveWeight(next);
      idle?.setEffectiveWeight(1 - next);
    }

    mixer.update(step);
  });

  return <primitive object={scene} />;
};

export default SoldierModel;
