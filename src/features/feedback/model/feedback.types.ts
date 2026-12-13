export type FeedbackStatus = "idle" | "sending" | "success" | "error";

export type FeedbackField = "name" | "message";

export type FeedbackFieldErrors = Partial<Record<FeedbackField, string>>;

export type FeedbackPayload = {
  name: string;
  message: string;
  botcheck: boolean;
};

export type Web3FormsResponse = {
  success?: boolean;
};
