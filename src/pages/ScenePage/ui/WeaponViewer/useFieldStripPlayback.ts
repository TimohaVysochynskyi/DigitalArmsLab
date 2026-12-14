/* eslint-disable react-hooks/immutability --
   керування AnimationAction — імперативне мутування (штатний патерн three). */

/* Покроковий режим: кліп `field_strip` стоїть на паузі, а його час ведемо самі — до цілі
   і рівно в неї, без перельоту, тож модель зупиняється точно на межі кроку. Нова ціль
   замінює стару з поточного місця. Ціль null — повернення в 0 (зібрано) і згасання.
   Зміна restartSignal — спершу назад у 0, далі до цілі у звичайному темпі.
   Повертає release: інший кліп забирає модель, і наступний вхід стартує наново. */

import { useCallback, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { LoopOnce, type AnimationAction } from "three";
import { FIELD_STRIP_MAX_SEEK } from "./viewer.config";

type PlaybackState = {
  isActive: boolean;
  isLeaving: boolean;
  target: number;
  /** Ціль, до якої йти після поточної (повтор з нуля). */
  next: number | null;
  speed: number;
};

const seekSpeed = (from: number, to: number) =>
  Math.max(1, Math.abs(to - from) / FIELD_STRIP_MAX_SEEK);

export const useFieldStripPlayback = (
  action: AnimationAction | null,
  targetTime: number | null,
  restartSignal: number,
  /** Готує сцену до режиму й повертає час кліпу, з якого почати. */
  onStart: () => number,
  fade: number,
) => {
  const state = useRef<PlaybackState>({
    isActive: false,
    isLeaving: false,
    target: 0,
    next: null,
    speed: 1,
  });
  const appliedRestart = useRef(restartSignal);

  useEffect(() => {
    const playback = state.current;
    if (!action) return;

    const isRestart = appliedRestart.current !== restartSignal;
    appliedRestart.current = restartSignal;
    playback.next = null;

    if (targetTime === null) {
      if (!playback.isActive) return;
      playback.isLeaving = true;
      playback.target = 0;
    } else {
      if (!playback.isActive) {
        const startTime = onStart();
        action.reset();
        action.setLoop(LoopOnce, 1);
        action.time = startTime;
        action.paused = true;
        action.fadeIn(fade).play();
        playback.isActive = true;
      }
      playback.isLeaving = false;

      if (isRestart && action.time > 0) {
        playback.target = 0;
        playback.next = targetTime;
      } else {
        playback.target = targetTime;
      }
    }

    playback.speed = seekSpeed(action.time, playback.target);
  }, [action, targetTime, restartSignal, onStart, fade]);

  useFrame((_, delta) => {
    const playback = state.current;
    if (!action || !playback.isActive) return;

    const distance = playback.target - action.time;
    const step = delta * playback.speed;

    if (Math.abs(distance) <= step) {
      action.time = playback.target;
      if (playback.next !== null) {
        playback.target = playback.next;
        playback.next = null;
        playback.speed = seekSpeed(action.time, playback.target);
      } else if (playback.isLeaving) {
        playback.isActive = false;
        action.fadeOut(fade);
      }
      return;
    }

    action.time += Math.sign(distance) * step;
  });

  return useCallback(() => {
    state.current.isActive = false;
  }, []);
};
