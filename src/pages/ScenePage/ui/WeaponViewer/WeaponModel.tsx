/* eslint-disable react-hooks/immutability --
   керування AnimationAction/mixer — імперативне мутування (штатний патерн three). */

/* Модель однієї одиниці: нормалізується до MODEL_RADIUS і центрується в початку координат,
   тож камера кадрує будь-який glb однаково. Тогл розбирання програє кліп один раз і
   лишає модель у кінцевій позі. Поки активний покроковий режим, тогл не діє. */

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import { useAnimations } from "@react-three/drei";
import { Box3, Group, LoopOnce, Sphere, Vector3 } from "three";
import { useGltfModel, useTunedMaterials } from "@/shared/Scene3D";
import {
  ASSEMBLY_CLIPS,
  DEFAULT_ORBIT,
  FIELD_STRIP_CLIPS,
  MODEL_RADIUS,
} from "./viewer.config";
import { useFieldStripPlayback } from "./useFieldStripPlayback";
import {
  orbitDirection,
  projectVertices,
  type ModelProjection,
} from "./viewer.math";

/* Матеріали стриманіші за лендінгові: тут модель роздивляються зблизька, тож рельєф і
   відбиття гасимо лише настільки, щоб прибрати мерехтіння блиску, не з'їдаючи деталь. */
const MATERIALS = { envMapIntensity: 0.5, normalScale: 0.9, roughnessBoost: 1.1 };

const FADE = 0.2;

type WeaponModelProps = {
  url: string;
  isDisassembled: boolean;
  /** Ціль кліпу `field_strip` у секундах; null — покроковий режим вимкнено. */
  fieldStripTime: number | null;
  /** Зміна — повтор кроків: модель збирається і йде до цілі заново. */
  fieldStripRestart: number;
  onAssemblyAvailable: (isAvailable: boolean) => void;
  onFieldStripAvailable: (isAvailable: boolean) => void;
  /** Обмір зібраної моделі у стартовому ракурсі — за ним камера кадрує сцену. */
  onMeasure: (projection: ModelProjection) => void;
};

const findClip = (names: string[], variants: string[]) =>
  names.find((name) => variants.includes(name.trim().toLowerCase()));

const WeaponModel = ({
  url,
  isDisassembled,
  fieldStripTime,
  fieldStripRestart,
  onAssemblyAvailable,
  onFieldStripAvailable,
  onMeasure,
}: WeaponModelProps) => {
  const root = useRef<Group>(null);
  const { scene, animations } = useGltfModel(url);
  const { actions } = useAnimations(animations, root);
  /** Поза, у якій тогл розбирання лишив модель. */
  const appliedDisassembled = useRef(false);
  const isFieldStrip = fieldStripTime !== null;

  const fit = useMemo(() => {
    const sphere = new Box3()
      .setFromObject(scene)
      .getBoundingSphere(new Sphere());

    return {
      scale: MODEL_RADIUS / (sphere.radius || 1),
      offset: sphere.center.clone().multiplyScalar(-1) as Vector3,
    };
  }, [scene]);

  const clips = useMemo(() => {
    const names = animations.map((clip) => clip.name);

    return {
      disassemble: findClip(names, ASSEMBLY_CLIPS.disassemble),
      assemble: findClip(names, ASSEMBLY_CLIPS.assemble),
      fieldStrip: findClip(names, FIELD_STRIP_CLIPS),
    };
  }, [animations]);

  useTunedMaterials(scene, MATERIALS);

  useEffect(() => {
    onAssemblyAvailable(Boolean(clips.disassemble));
    onFieldStripAvailable(Boolean(clips.fieldStrip));
  }, [clips, onAssemblyAvailable, onFieldStripAvailable]);

  // Міряємо у зібраній позі, до старту будь-якого кліпу.
  useLayoutEffect(() => {
    const group = root.current;
    if (!group) return;

    onMeasure(
      projectVertices(
        group,
        orbitDirection(DEFAULT_ORBIT.phi, DEFAULT_ORBIT.theta),
      ),
    );
  }, [scene, fit, onMeasure]);

  // Розібрану тоглом модель режим кроків підхоплює з кінця кліпу (там та сама поза).
  const startFieldStrip = useCallback(() => {
    for (const key in actions) {
      if (key !== clips.fieldStrip) actions[key]?.fadeOut(FADE);
    }

    const wasDisassembled = appliedDisassembled.current;
    appliedDisassembled.current = false;
    const action = clips.fieldStrip ? actions[clips.fieldStrip] : null;

    return wasDisassembled && action ? action.getClip().duration : 0;
  }, [actions, clips]);

  const releaseFieldStrip = useFieldStripPlayback(
    (clips.fieldStrip && actions[clips.fieldStrip]) || null,
    fieldStripTime,
    fieldStripRestart,
    startFieldStrip,
    FADE,
  );

  useEffect(() => {
    if (isFieldStrip || isDisassembled === appliedDisassembled.current) return;
    appliedDisassembled.current = isDisassembled;

    // Немає окремого кліпу збирання — програємо розбирання у зворотному напрямку.
    const name = isDisassembled
      ? clips.disassemble
      : (clips.assemble ?? clips.disassemble);
    const action = name ? actions[name] : null;
    if (!action) return;

    releaseFieldStrip();
    for (const key in actions) {
      if (key !== name) actions[key]?.fadeOut(FADE);
    }

    const isReversed = !isDisassembled && !clips.assemble;
    const duration = action.getClip().duration;

    action.reset();
    action.setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    action.timeScale = isReversed ? -1 : 1;
    action.time = isReversed ? duration : 0;
    action.fadeIn(FADE).play();
  }, [isDisassembled, isFieldStrip, actions, clips, releaseFieldStrip]);

  return (
    <group ref={root} scale={fit.scale}>
      <primitive object={scene} position={fit.offset} />
    </group>
  );
};

export default WeaponModel;
