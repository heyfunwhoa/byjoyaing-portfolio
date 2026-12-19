"use client";

import { contactFieldError, contactFields, EMAIL_MAX, minMessageLength, minNameLength, type ContactField } from "@/lib/contact-fields";
import Link from "next/link";
import { Check, CircleAlert, CircleCheck, Mail } from "lucide-react";
import { inquiryStarter, inquiryTypes, type InquiryType } from "@/lib/contact-reasons";
import { linkedinProfile } from "@/lib/portfolio/external-links";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "block w-full rounded-md border border-input bg-card px-3.5 text-base text-foreground focus:border-accent focus-visible:outline-offset-1 aria-invalid:border-destructive aria-invalid:shadow-[inset_0_0_0_1px_var(--destructive)]";

/** Limits stay in the page for screen readers and appear on screen while the field is in use. */
const hintClass = "text-sm text-muted opacity-0 group-focus-within:opacity-100";

/** The message hint becomes a countdown for this many remaining characters. */
const countdownFrom = 200;

export function InquiryForm({
  selectedPlaybook,
  startingMessage,
  startingType,
}: { selectedPlaybook?: string; startingMessage?: string; startingType?: InquiryType } = {}) {
  const prefill = selectedPlaybook ? `I'd like to learn more about ${selectedPlaybook}. ` : (startingMessage ?? "");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [inquiryType, setInquiryType] = useState(startingType);
  const [note, setNote] = useState<"starter" | "kept" | null>(startingType ? "starter" : null);
  const [remaining, setRemaining] = useState<number>(EMAIL_MAX.message);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const starter = useRef(prefill);
  const startedAt = useRef(0);
  const submitting = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  /** Choosing a type swaps untouched starter text. Anything the visitor typed stays as it is. */
  function chooseType(type: InquiryType) {
    const field = messageField.current;
    if (!field) return;
    const next = inquiryType === type ? undefined : type;
    const untouched = field.value.trim() === "" || field.value === starter.current;
    setInquiryType(next);
    if (!untouched) {
      setNote(next ? "kept" : null);
      return;
    }
    starter.current = next ? inquiryStarter(next) : "";
    field.value = starter.current;
    setRemaining(EMAIL_MAX.message - field.value.length);
    setNote(next ? "starter" : null);
    if (errors.message) setErrors((previous) => ({ ...previous, message: contactFieldError("message", field.value) }));
  }

  const typeNote =
    note === "kept" ? "Your message is unchanged."
    : note === "starter" && inquiryType === "work-example" ? "I review each request individually, so nothing is shared automatically."
    : note === "starter" ? "I added a starter line below. Edit it however you like."
    : "";

  function fieldFeedback(field: ContactField) {
    return {
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": [field !== "email" && `contact-${field}-hint`, errors[field] && `contact-${field}-error`].filter(Boolean).join(" ") || undefined,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (field === "message") {
          setRemaining(EMAIL_MAX.message - event.currentTarget.value.length);
          setNote(null);
        }
        if (!errors[field]) return;
        const error = contactFieldError(field, event.currentTarget.value);
        setErrors((previous) => ({ ...previous, [field]: error }));
      },
    };
  }

  function errorMessage(field: ContactField) {
    return errors[field] && <p id={`contact-${field}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-destructive"><CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{errors[field]}</p>;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const note = String(data.get("message") ?? "");

    const nextErrors: Partial<Record<ContactField, string>> = {};
    for (const field of contactFields) {
      const error = contactFieldError(field, String(data.get(field) ?? ""));
      if (error) nextErrors[field] = error;
    }
    setErrors(nextErrors);
    const firstInvalid = contactFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus("idle");
      setMessage("");
      requestAnimationFrame(() => (form.elements.namedItem(firstInvalid) as HTMLElement)?.focus());
      return;
    }

    submitting.current = true;
    setStatus("sending");
    setMessage("Sending your message…");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: note,
          website: data.get("website"),
          startedAt: startedAt.current,
        }),
      });
      const payload = (await response.json()) as { error?: string;
        field?: ContactField;
      };

      if (!response.ok) {
        if (payload.field && contactFields.includes(payload.field) && payload.error) {
          const field = payload.field;
          setErrors({ [field]: payload.error });
          requestAnimationFrame(() => (form.elements.namedItem(field) as HTMLElement)?.focus());
        }
        setStatus("error");
        setMessage(payload.error ?? "Something went wrong.");
        return;
      }

      form.reset();
      starter.current = "";
      if (messageField.current) messageField.current.value = "";
      setRemaining(EMAIL_MAX.message);
      setInquiryType(undefined);
      setNote(null);
      setStatus("sent");
      setMessage("Message sent. I’ll reply if I can help.");
    } catch {
      setStatus("error");
      setMessage(
        "Could not send that message. Please try again or message me on LinkedIn.",
      );
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form
      id="write"
      method="post"
      onSubmit={onSubmit}
      noValidate
      data-ph-no-autocapture=""
      className="relative flex min-w-0 scroll-mt-24 flex-col gap-6"
    >
      <div>
        <h2 id="access" className="flex scroll-mt-24 items-center gap-2 text-xl font-semibold">
          <Mail size={20} className="shrink-0 text-accent" aria-hidden="true" />
          Send a message
        </h2>
        <p className="mt-1.5 text-sm text-muted">Name, email and message are required.</p>
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div role="group" aria-labelledby="contact-type-label" className="border-t border-border pt-5">
        <p id="contact-type-label" className="flex items-baseline justify-between gap-3 text-sm font-medium">
          What brings you here? <span className="font-normal text-muted">Optional</span>
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {inquiryTypes.map((type) => {
            const selected = inquiryType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                aria-pressed={selected}
                onClick={() => chooseType(type.id)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border py-2 pr-4 pl-3 text-left text-sm font-medium text-foreground hover:border-accent ${
                  selected ? "border-accent bg-surface-clay" : "border-input"
                }`}
              >
                <span aria-hidden="true" className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${selected ? "border-accent bg-accent text-accent-foreground" : "border-input"}`}>
                  {selected && <Check size={11} strokeWidth={3} />}
                </span>
                {type.label}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-2.5 min-h-5 text-sm text-muted">{typeNote}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
        <div className="group min-w-0">
          <div className="flex flex-wrap justify-between gap-x-3">
            <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
            <p id="contact-name-hint" className={hintClass}>{minNameLength} to {EMAIL_MAX.name} characters</p>
          </div>
          <input id="contact-name" required minLength={minNameLength} maxLength={EMAIL_MAX.name} name="name" autoComplete="name" className={`${fieldClass} mt-1.5 h-12`} {...fieldFeedback("name")} />
          {errorMessage("name")}
        </div>
        <div className="min-w-0">
          <div className="flex">
            <label htmlFor="contact-email" className="text-sm font-medium">Email address</label>
          </div>
          <input id="contact-email" required maxLength={EMAIL_MAX.email} name="email" type="email" autoComplete="email" className={`${fieldClass} mt-1.5 h-12`} {...fieldFeedback("email")} />
          {errorMessage("email")}
        </div>
      </div>
      <div className="group">
        <div className="flex flex-wrap justify-between gap-x-3">
          <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
          <p id="contact-message-hint" className={hintClass}>
            {remaining <= countdownFrom
              ? `${remaining} characters left`
              : `${minMessageLength} to ${EMAIL_MAX.message.toLocaleString("en-US")} characters`}
          </p>
        </div>
        <textarea
          ref={messageField}
          id="contact-message"
          required
          minLength={minMessageLength}
          maxLength={EMAIL_MAX.message}
          name="message"
          key={selectedPlaybook ?? "general"}
          defaultValue={prefill}
          placeholder="What would you like to discuss?"
          className={`${fieldClass} mt-1.5 h-52 py-3 leading-[26px] sm:h-56`}
          {...fieldFeedback("message")}
        />
        {errorMessage("message")}
      </div>
      <button
        type="submit"
        aria-disabled={status === "sending"}
        aria-busy={status === "sending"}
        className="inline-flex h-12 w-full items-center justify-center rounded-md bg-accent px-7 text-sm font-medium text-accent-foreground transition-colors hover:bg-primary-hover aria-disabled:cursor-wait aria-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none sm:w-auto sm:min-w-50 sm:self-start"
      >
        <span className="sr-only">Send message</span>
        <span aria-hidden="true">
          {status === "sending" ? "Sending…" : "Send message"}
        </span>
      </button>
      {/* While sending, the button shows the state and this region only announces it. */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={status === "sending" ? "sr-only" : message ? "rounded-xl border border-border bg-card p-4 text-sm leading-6" : "-mt-6"}
      >
        {message ? (
          <>
            <p className="flex items-center gap-2 font-medium text-foreground">
              {status === "error" && <CircleAlert size={18} className="shrink-0 text-accent" aria-hidden="true" />}
              {status === "sent" && <CircleCheck size={18} className="shrink-0 text-accent" aria-hidden="true" />}
              {status === "error" ? "Message not sent" : status === "sent" ? "Message sent" : "Sending"}
            </p>
            <p className="mt-1 text-muted">{message}</p>
            {status === "error" && (
              <a href={linkedinProfile.href} className="inline-flex min-h-11 items-center rounded-sm font-medium text-accent underline underline-offset-4">
                Message me on LinkedIn
              </a>
            )}
          </>
        ) : null}
      </div>
      <div className="text-sm leading-6 text-muted">
        <p>
          I use your email to reply to your message.{" "}
          <Link href="/privacy#messages" className="text-foreground underline underline-offset-4">Privacy</Link>
        </p>
        <p className="mt-1">I review requests for work examples individually.</p>
      </div>
    </form>
  );
}
