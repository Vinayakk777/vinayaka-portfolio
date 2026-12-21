"use client";

import { Check } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { siteConfig } from "@/data/site";
import {
  contactLimits,
  emptyContactForm,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactPayload,
} from "@/lib/contact";

type ContactApiResponse =
  | { ok: true; delivery: "email" }
  | { ok: true; delivery: "mailto"; mailto: string }
  | { ok: false; message: string };

type SuccessResult =
  | { delivery: "email"; name: string; email: string }
  | { delivery: "mailto"; name: string; mailto: string };

const fieldIds: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  subject: "contact-subject",
  message: "contact-message",
};

const fieldOrder: ContactField[] = ["name", "email", "subject", "message"];

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(emptyContactForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<SuccessResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (result) successRef.current?.focus();
  }, [result]);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.target.name as keyof ContactPayload;
    const value = event.target.value;

    setValues((previous) => ({ ...previous, [field]: value }));
    setSubmitError(null);

    if (field !== "website") {
      setErrors((previous) => {
        if (!previous[field]) return previous;
        const next = { ...previous };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
      if (firstInvalid) {
        document.getElementById(fieldIds[firstInvalid])?.focus();
      }
      return;
    }

    setPending(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as
        | ContactApiResponse
        | null;

      if (!response.ok || !data || !data.ok) {
        setSubmitError(
          data && !data.ok
            ? data.message
            : `Something went wrong while sending your message. Please email me directly at ${siteConfig.email}.`,
        );
        return;
      }

      if (data.delivery === "mailto") {
        setResult({
          delivery: "mailto",
          name: values.name.trim(),
          mailto: data.mailto,
        });
      } else {
        setResult({
          delivery: "email",
          name: values.name.trim(),
          email: values.email.trim(),
        });
      }
    } catch {
      setSubmitError(
        `Network error. Please check your connection or email me directly at ${siteConfig.email}.`,
      );
    } finally {
      setPending(false);
    }
  }

  function returnToForm() {
    setResult(null);
    setSubmitError(null);
    window.setTimeout(
      () => document.getElementById(fieldIds.name)?.focus(),
      0,
    );
  }

  function resetForm() {
    setValues(emptyContactForm);
    setErrors({});
    setSubmitError(null);
    setResult(null);
    window.setTimeout(
      () => document.getElementById(fieldIds.name)?.focus(),
      0,
    );
  }

  if (result) {
    return (
      <div
        className="border-[3px] border-black bg-white"
        role="region"
        aria-label="Message status"
      >
        <div className="flex items-center justify-between gap-4 border-b-[3px] border-black bg-black px-5 py-4 text-white md:px-6">
          <p className="font-display text-lg uppercase leading-none md:text-xl">
            {result.delivery === "email" ? "Message sent" : "One last step"}
          </p>
          <span className="font-mono text-[10px] tracking-[0.14em]">
            STATUS / OK
          </span>
        </div>

        <div className="p-5 md:p-8">
          <span className="inline-flex h-12 w-12 items-center justify-center border-[3px] border-black bg-black text-white">
            <Check
              aria-hidden="true"
              size={24}
              strokeWidth={3}
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </span>

          <h3
            ref={successRef}
            tabIndex={-1}
            className="mt-5 font-display text-2xl uppercase leading-tight outline-none md:text-3xl"
          >
            {result.delivery === "email"
              ? "Thanks — message received."
              : "Your message is ready."}
          </h3>

          {result.delivery === "email" ? (
            <>
              <p className="mt-3 max-w-lg leading-relaxed">
                Thanks, {result.name}. I&apos;ll reply to{" "}
                <strong className="font-semibold">{result.email}</strong> as
                soon as I can.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="btn btn--secondary btn--sm mt-6"
              >
                Send another message
              </button>
            </>
          ) : (
            <>
              <p className="mt-3 max-w-lg leading-relaxed">
                Thanks, {result.name}. Your email app needs one click to send
                the message to{" "}
                <strong className="font-semibold">{siteConfig.email}</strong>.
                Nothing has been sent yet.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={result.mailto} className="btn btn--primary">
                  Open email draft <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  onClick={returnToForm}
                  className="btn btn--secondary"
                >
                  Back to form
                </button>
              </div>

              <p className="mt-5 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em]">
                If your mail app doesn&apos;t open, email{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="link normal-case tracking-normal"
                >
                  {siteConfig.email}
                </a>{" "}
                directly.
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className="border-[3px] border-black bg-white"
    >
      <div className="flex items-center justify-between gap-4 border-b-[3px] border-black bg-black px-5 py-4 text-white md:px-6">
        <h3
          id="contact-form-title"
          className="font-display text-xl uppercase leading-none"
        >
          Send a message
        </h3>
        <span className="font-mono text-[10px] tracking-[0.14em]">
          REPLY VIA EMAIL
        </span>
      </div>

      <div className="space-y-6 p-5 md:p-7">
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            id={fieldIds.name}
            name="name"
            label="Name"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            autoComplete="name"
            placeholder="Your name"
            maxLength={contactLimits.nameMax}
            required
          />

          <TextField
            id={fieldIds.email}
            name="email"
            label="Email"
            type="email"
            inputMode="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={contactLimits.emailMax}
            required
          />
        </div>

        <TextField
          id={fieldIds.subject}
          name="subject"
          label="Subject (optional)"
          value={values.subject}
          onChange={handleChange}
          error={errors.subject}
          help="A role, a project, or a quick hello."
          placeholder="What is this about?"
          maxLength={contactLimits.subjectMax}
        />

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={fieldIds.message} className="field-label">
              Message
            </label>
            <span
              id="contact-message-count"
              className="font-mono text-[10px]"
              aria-hidden="true"
            >
              {values.message.length} / {contactLimits.messageMax}
            </span>
          </div>
          <textarea
            id={fieldIds.message}
            name="message"
            className="field-input"
            rows={5}
            value={values.message}
            onChange={handleChange}
            placeholder="Tell me what you're building, the role you're hiring for, or the problem you want to solve."
            maxLength={contactLimits.messageMax}
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={
              errors.message
                ? "contact-message-error contact-message-count"
                : "contact-message-help contact-message-count"
            }
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              className="field-help field-error"
              role="alert"
            >
              {errors.message}
            </p>
          ) : (
            <p id="contact-message-help" className="field-help">
              Minimum {contactLimits.messageMin} characters.
            </p>
          )}
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            value={values.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {submitError ? (
          <div
            role="alert"
            className="border-[3px] border-error p-4 font-mono text-xs leading-relaxed text-error"
          >
            {submitError}
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t-[3px] border-black pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em]">
            No newsletters. No spam. Just a direct reply to your inbox.
          </p>
          <button
            type="submit"
            disabled={pending}
            className="btn btn--primary shrink-0"
          >
            {pending ? "Sending..." : "Send message"}
          </button>
        </div>
      </div>
    </form>
  );
}

type TextFieldProps = {
  id: string;
  name: ContactField;
  label: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  help?: string;
  type?: "text" | "email";
  autoComplete?: string;
  inputMode?: "text" | "email";
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
};

function TextField({
  id,
  name,
  label,
  value,
  onChange,
  error,
  help,
  type = "text",
  ...rest
}: TextFieldProps) {
  const errorId = `${id}-error`;
  const helpId = `${id}-help`;

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className="field-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : help ? helpId : undefined}
        {...rest}
      />
      {error ? (
        <p id={errorId} className="field-help field-error" role="alert">
          {error}
        </p>
      ) : help ? (
        <p id={helpId} className="field-help">
          {help}
        </p>
      ) : null}
    </div>
  );
}
