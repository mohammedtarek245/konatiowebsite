export type FieldName = "name" | "email" | "industry" | "stage" | "link" | "message";

type Validator = (value: string) => string | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_LIKE = /^https?:\/\/[^\s]+\.[^\s]+$/i;

/** Returns an error message, or null when the value is fine. */
export const validators: Record<FieldName, Validator> = {
  name: (v) => (v.trim().length >= 2 ? null : "Enter your name."),
  email: (v) => (EMAIL.test(v.trim()) ? null : "Enter a valid email address."),
  industry: (v) => (v.trim().length >= 2 ? null : "Tell us your industry."),
  stage: (v) => (v ? null : "Choose where you are now."),
  link: (v) =>
    !v.trim() || URL_LIKE.test(v.trim())
      ? null
      : "Enter a full link starting with https://, or leave it empty.",
  message: (v) => (v.trim().length >= 40 ? null : "A few more words, please: at least 40 characters."),
};

/** In the order they appear on screen, so the first error can take focus. */
export const fieldNames = Object.keys(validators) as FieldName[];

export class SubmitError extends Error {
  constructor(readonly status: number) {
    super(`Form submission failed with status ${status}`);
  }
}

/** Netlify Forms accepts a url-encoded POST to any page on the site. */
export async function submitLead(data: FormData): Promise<void> {
  const body = new URLSearchParams();
  data.forEach((value, key) => body.append(key, String(value)));
  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!response.ok) throw new SubmitError(response.status);
}

const DEFAULT_FAILURE =
  "That didn't send. Please email us at info@konatio.com and we'll pick it up from there.";

/** Message shown when submitLead fails. */
export function describeSubmitFailure(_error: unknown): string {
  // TODO(human): return a more specific message for the failures worth telling apart.
  return DEFAULT_FAILURE;
}
