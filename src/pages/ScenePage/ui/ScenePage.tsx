import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { useFieldStripSteps, useWeaponDetail } from "@/features/arsenal";
import Loader from "@/shared/Loader";
import { hideAppLoader } from "@/shared/lib/appLoader";
import { WEAPON_STATE_KEY } from "@/shared/lib";

import WeaponViewer from "./WeaponViewer";
import SceneToolbar from "./SceneToolbar";
import WeaponCaption from "./WeaponCaption";
import WeaponInfoDrawer from "./WeaponInfoDrawer";
import FieldStripPanel from "./FieldStripPanel";
import { fieldStripTime } from "./fieldStripTime";
import { useSceneControls } from "./useSceneControls";

import css from "./ScenePage.module.css";

const ScenePage = () => {
  const { weaponId } = useParams();
  const { data: weapon, isLoading, error } = useWeaponDetail(weaponId);
  const { data: stripSteps } = useFieldStripSteps(weaponId);
  const controls = useSceneControls(weaponId);
  const stripStep = stripSteps ? controls.stripStep : null;
  const shownStep =
    stripSteps && stripStep !== null ? stripSteps[stripStep] : null;
  const stepAnnouncement =
    stripSteps && stripStep !== null && shownStep
      ? [
          `Крок ${stripStep + 1} з ${stripSteps.length}.`,
          shownStep.title,
          shownStep.description,
          shownStep.note,
        ]
          .filter(Boolean)
          .join(" ")
      : "";

  // Сторінка має власний Loader у в'ювері → стартовий лоадер ховаємо на монтуванні.
  useEffect(() => {
    hideAppLoader();
  }, []);

  return (
    <div className={css.page}>
      <div className={css.bgEffect} />
      <div className={css.container}>
        {/* Несемо назад id одиниці — Лабораторія відкриє слайдер саме на ній (працює й тоді,
            коли на сцену зайшли за прямим посиланням, без візиту в Лабораторію). */}
        <Link
          to="/lab"
          state={{ [WEAPON_STATE_KEY]: weaponId }}
          className={css.backLink}
        >
          <svg
            className={css.backIcon}
            viewBox="0 0 14 14"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M1.92125 7.5H14V6.5H1.92125L7.7135 0.70775L7 0L0 7L7 14L7.7135 13.2923L1.92125 7.5Z" />
          </svg>
          Повернутись до Лабораторії
        </Link>

        {isLoading && <Loader />}
        {error && <p className={css.error}>{error}</p>}

        {weapon && (
          <>
            <WeaponViewer
              key={weapon.id}
              className={`${css.viewer} ${stripStep !== null ? css.viewerStrip : ""}`}
              modelUrl={weapon.modelUrl}
              isDisassembled={controls.isDisassembled}
              fieldStripTime={
                stripSteps && stripStep !== null
                  ? fieldStripTime(stripSteps, stripStep)
                  : null
              }
              fieldStripRestart={controls.stripRestart}
              autoRotate={controls.isAutoRotating}
              resetSignal={controls.resetSignal}
              focusOrbit={
                (stripStep !== null && stripSteps?.[stripStep]?.view) || null
              }
              onAssemblyAvailable={controls.setHasAssembly}
              onFieldStripAvailable={controls.setHasFieldStrip}
              onUserInteract={controls.stopAutoRotate}
            />

            <div className={css.infoWrapper}>
              <WeaponCaption
                className={`${css.caption} ${stripStep !== null ? css.captionHidden : ""}`}
                weapon={weapon}
              />

              <SceneToolbar
                className={css.toolbar}
                isInfoOpen={controls.isInfoOpen}
                onToggleInfo={controls.toggleInfo}
                isAutoRotating={controls.isAutoRotating}
                onResetView={controls.resetView}
                hasAssembly={controls.hasAssembly}
                isDisassembled={controls.isDisassembled}
                onToggleAssembly={controls.toggleAssembly}
                hasFieldStrip={Boolean(stripSteps) && controls.hasFieldStrip}
                isFieldStrip={stripStep !== null}
                onToggleFieldStrip={controls.toggleFieldStrip}
              />
            </div>

            {/* Живий регіон стоїть у DOM і до входу в режим — інакше перший крок,
                що з'являється разом із панеллю, скрінрідер може не озвучити. */}
            <p className={css.srOnly} aria-live="polite">
              {stepAnnouncement}
            </p>

            {stripSteps && stripStep !== null && (
              <FieldStripPanel
                className={css.stripPanel}
                steps={stripSteps}
                stepIndex={stripStep}
                onStepChange={controls.setStripStep}
                onRestart={controls.restartFieldStrip}
              />
            )}
            <WeaponInfoDrawer
              className={css.drawer}
              weapon={weapon}
              isOpen={controls.isInfoOpen}
              onClose={controls.closeInfo}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default ScenePage;
