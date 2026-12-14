import type { FieldStripStep } from "@/features/arsenal";

import css from "./FieldStripPanel.module.css";

type FieldStripPanelProps = {
  className?: string;
  steps: FieldStripStep[];
  stepIndex: number;
  onStepChange: (index: number) => void;
  /** Повтор з нуля: модель збирається і знову показує крок 1. */
  onRestart: () => void;
};

const FieldStripPanel = ({
  className = "",
  steps,
  stepIndex,
  onStepChange,
  onRestart,
}: FieldStripPanelProps) => {
  const step = steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === steps.length - 1;

  return (
    <section
      className={`${css.panel} ${className}`}
      aria-label="Покрокове розбирання"
    >
      <div className={css.body}>
        <p className={css.counter}>
          Крок {stepIndex + 1} з {steps.length}
        </p>
        <h2 className={css.title}>{step.title}</h2>
        <p className={css.description}>{step.description}</p>
        {step.note && <p className={css.note}>{step.note}</p>}
      </div>

      <div className={css.actions}>
        <button
          type="button"
          className={css.button}
          onClick={() => onStepChange(stepIndex - 1)}
          disabled={isFirst}
        >
          Назад
        </button>
        <button
          type="button"
          className={`${css.button} ${css.primary}`}
          onClick={() => onStepChange(stepIndex + 1)}
          disabled={isLast}
        >
          Далі
        </button>
        <button
          type="button"
          className={css.button}
          onClick={onRestart}
          disabled={isFirst}
        >
          Почати спочатку
        </button>
      </div>
    </section>
  );
};

export default FieldStripPanel;
