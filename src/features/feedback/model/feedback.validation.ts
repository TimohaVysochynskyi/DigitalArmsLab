import type { ObjectSchema } from "yup";

import type { FeedbackFieldErrors, FeedbackField } from "./feedback.types";

export type FeedbackFormValues = {
  name: string;
  message: string;
};

export const feedbackInitialValues: FeedbackFormValues = {
  name: "",
  message: "",
};

// yup вантажиться з першою перевіркою, а не в чанку першого екрана HomePage.
let schemaPromise: Promise<ObjectSchema<FeedbackFormValues>> | null = null;

export const loadFeedbackValidationSchema = () =>
  (schemaPromise ??= import("yup").then((yup) =>
    yup
      .object({
        name: yup
          .string()
          .trim()
          .required("Введіть ім'я")
          .min(2, "Щонайменше 2 символи")
          .max(60, "Не більше 60 символів"),
        message: yup
          .string()
          .trim()
          .required("Напишіть повідомлення")
          .min(10, "Щонайменше 10 символів")
          .max(2000, "Не більше 2000 символів"),
      })
      .required(),
  ).catch(() => {
    schemaPromise = null;
    throw new Error("Не вдалося завантажити форму. Перевірте інтернет і спробуйте ще раз");
  }));

export type FeedbackValidationResult =
  | { data: FeedbackFormValues; errors: null }
  | { data: null; errors: FeedbackFieldErrors };

export const validateFeedback = async (
  values: FeedbackFormValues,
): Promise<FeedbackValidationResult> => {
  const schema = await loadFeedbackValidationSchema();

  try {
    return { data: schema.validateSync(values, { abortEarly: false }), errors: null };
  } catch (error) {
    const issues = (error as { inner?: { path?: string; message: string }[] }).inner;
    if (!issues) throw error;

    const errors: FeedbackFieldErrors = {};
    for (const issue of issues) {
      const field = issue.path as FeedbackField | undefined;
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return { data: null, errors };
  }
};
