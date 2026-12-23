import { useState, type ReactNode, type SubmitEvent } from "react";
import { useInView } from "../hooks/useInView";
import { describeSubmitFailure, fieldNames, submitLead, validators, type FieldName } from "../lib/leadForm";

type Errors = Partial<Record<FieldName | "consent", string>>;
type Status = { kind: "ok" | "no"; text: string } | null;

const SUCCESS = "Thank you. Your message reached both partners, and we'll reply by email.";
const CONSENT_ERROR = "Please agree so we can reply to you.";

const stages = [
  "Just an idea",
  "Talked to potential customers",
  "Have a prototype",
  "Already have paying customers",
];

interface FieldProps {
  id: string;
  label: ReactNode;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}

function Field({ id, label, error, wide, children }: FieldProps) {
  return (
    <div className={`fd${wide ? " w" : ""}${error ? " bad" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      <span className="er" id={`${id}-error`}>
        {error}
      </span>
    </div>
  );
}

export function LeadForm() {
  const [ref, inView] = useInView<HTMLFormElement>();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  const setError = (name: keyof Errors, message: string | null) =>
    setErrors((current) => ({ ...current, [name]: message ?? undefined }));

  /** Shared by every text field: an error clears as soon as the value is fixed. */
  const control = (name: FieldName, id: string) => ({
    id,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-error` : undefined,
    onChange: (event: { target: { value: string } }) => {
      if (errors[name]) setError(name, validators[name](event.target.value));
    },
  });

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus(null);

    const found: Errors = {};
    for (const name of fieldNames) {
      const message = validators[name](String(data.get(name) ?? ""));
      if (message) found[name] = message;
    }
    if (!data.has("consent")) found.consent = CONSENT_ERROR;
    setErrors(found);

    const firstInvalid = [...fieldNames, "consent" as const].find((name) => found[name]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Only bots fill in the hidden field: drop the message without telling them.
    if (data.get("website")) {
      form.reset();
      return;
    }

    setSending(true);
    try {
      await submitLead(data);
      form.reset();
      setStatus({ kind: "ok", text: SUCCESS });
    } catch (error) {
      setStatus({ kind: "no", text: describeSubmitFailure(error) });
    } finally {
      setSending(false);
    }
  };

  // data-netlify, netlify-honeypot and the hidden form-name field are how Netlify recognises this form.
  return (
    <form
      ref={ref}
      className={`lf rv${inView ? " in" : ""}`}
      name="venture"
      method="POST"
      action="/thanks.html"
      data-netlify="true"
      netlify-honeypot="website"
      noValidate
      onSubmit={onSubmit}
    >
      <input type="hidden" name="form-name" value="venture" />
      <p className="hp" aria-hidden="true">
        <label>
          Leave this empty <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <Field id="f-name" label="Full name" error={errors.name}>
        <input {...control("name", "f-name")} autoComplete="name" required maxLength={100} />
      </Field>
      <Field id="f-email" label="Work email" error={errors.email}>
        <input {...control("email", "f-email")} type="email" autoComplete="email" required maxLength={200} />
      </Field>
      <Field id="f-ind" label="Your industry" error={errors.industry}>
        <input
          {...control("industry", "f-ind")}
          required
          maxLength={100}
          placeholder="Freight and logistics"
        />
      </Field>
      <Field id="f-stage" label="Where are you now?" error={errors.stage}>
        <select {...control("stage", "f-stage")} required>
          <option value="">Choose one</option>
          {stages.map((stage) => (
            <option key={stage}>{stage}</option>
          ))}
        </select>
      </Field>
      <Field
        id="f-link"
        label={
          <>
            LinkedIn or website <span>(optional)</span>
          </>
        }
        error={errors.link}
        wide
      >
        <input
          {...control("link", "f-link")}
          type="url"
          inputMode="url"
          maxLength={300}
          placeholder="https://"
        />
      </Field>
      <Field
        id="f-msg"
        label="The problem, who pays to solve it, and why you know this market"
        error={errors.message}
        wide
      >
        <textarea {...control("message", "f-msg")} required minLength={40} maxLength={3000} />
      </Field>
      <label className="ck">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-describedby={errors.consent ? "f-ok-error" : undefined}
          onChange={(event) => {
            if (event.target.checked) setError("consent", null);
          }}
        />
        <span>
          I agree that Konatio may use these details to reply to my enquiry, as described in the{" "}
          <a href="/privacy.html">privacy notice</a>.
        </span>
      </label>
      <span className="er" id="f-ok-error" style={{ gridColumn: "1/-1", fontSize: 13, color: "#F08A68" }}>
        {errors.consent}
      </span>
      <div className={`st${status ? ` ${status.kind}` : ""}`} role="status" aria-live="polite">
        {status?.text}
      </div>
      <div className="sb">
        <button type="submit" disabled={sending}>
          {sending ? "Sending" : "Send to Konatio"}
        </button>
        <small>No newsletter, no mailing list. Only a reply.</small>
      </div>
    </form>
  );
}
