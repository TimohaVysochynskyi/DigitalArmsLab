import { useRef, useState } from "react";

import { sendFeedback } from "../services/feedback.service";
import {
  feedbackInitialValues,
  loadFeedbackValidationSchema,
  validateFeedback,
} from "../model/feedback.validation";
import type {
  FeedbackField,
  FeedbackFieldErrors,
  FeedbackStatus,
} from "../model/feedback.types";

const SEND_ERROR = "Не вдалося надіслати повідомлення. Спробуйте ще раз";

export const useFeedbackForm = () => {
  const [values, setValues] = useState(feedbackInitialValues);
  const [errors, setErrors] = useState<FeedbackFieldErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [status, setStatus] = useState<FeedbackStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [botcheck, setBotcheck] = useState(false);
  const isBusy = useRef(false);

  const setField = (field: FeedbackField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (status === "success") setStatus("idle");
    if (isSubmitted) {
      validateFeedback(next)
        .then((result) => setErrors(result.errors ?? {}))
        .catch(() => undefined);
    }
  };

  const preload = () => {
    loadFeedbackValidationSchema().catch(() => undefined);
  };

  const submit = async () => {
    if (isBusy.current) return;
    isBusy.current = true;

    try {
      setIsSubmitted(true);
      const { data, errors: nextErrors } = await validateFeedback(values);
      setErrors(nextErrors ?? {});
      if (!data) {
        setStatus("idle");
        return;
      }

      setStatus("sending");
      setSubmitError(null);
      await sendFeedback({ ...data, botcheck });
      setValues(feedbackInitialValues);
      setIsSubmitted(false);
      setStatus("success");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : SEND_ERROR);
      setStatus("error");
    } finally {
      isBusy.current = false;
    }
  };

  return {
    values,
    errors,
    status,
    submitError,
    botcheck,
    setField,
    setBotcheck,
    preload,
    submit,
  };
};
