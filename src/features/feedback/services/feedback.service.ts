/* Web3Forms: https://docs.web3forms.com/getting-started/api-reference */

import type { FeedbackPayload } from "../model/feedback.types";

const ENDPOINT = "https://api.web3forms.com/submit";
const SUBJECT = "DigitalArmsLab — фідбек";

type Web3FormsResponse = {
  success?: boolean;
};

export const sendFeedback = async ({
  name,
  message,
  botcheck,
}: FeedbackPayload): Promise<void> => {
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!accessKey) throw new Error("Форму ще не налаштовано");

  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: SUBJECT,
        name,
        message,
        botcheck,
      }),
    });
  } catch {
    throw new Error("Немає з'єднання. Перевірте інтернет і спробуйте ще раз");
  }

  if (response.status === 429) {
    throw new Error("Забагато спроб. Спробуйте за кілька хвилин");
  }

  const result = (await response.json().catch(() => null)) as Web3FormsResponse | null;
  if (!response.ok || result?.success !== true) {
    throw new Error("Не вдалося надіслати повідомлення. Спробуйте ще раз");
  }
};
