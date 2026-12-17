"use client";

import { track } from "@vercel/analytics";
import { isReviewedVercelPublicPage } from "@/lib/analytics-routes";
import { isOptedOut } from "@/lib/vercel-analytics";
import { contactFieldError, contactFields, EMAIL_MAX, minMessageLength, minNameLength, type ContactField } from "@/lib/contact-fields";
import Link from "next/link";
import { CircleAlert, CircleCheck, Mail } from "lucide-react";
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
  "h-11 rounded-md border border-input bg-background px-3 text-base text-foreground outline-none focus:border-accent";

export function InquiryForm({
  selectedPlaybook,
  startingMessage,
}: { selectedPlaybook?: string; startingMessage?: string } = {}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const startedAt = useRef(0);
  const submitting = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function fieldFeedback(field: ContactField) {
    return {
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": [field !== "email" && `contact-${field}-hint`, errors[field] && `contact-${field}-error`].filter(Boolean).join(" ") || undefined,
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (!errors[field]) return;
        const error = contactFieldError(field, event.currentTarget.value);
        setErrors((previous) => ({ ...previous, [field]: error }));
      },
    };
  }

  function errorMessage(field: ContactField) {
    return errors[field] && <p id={`contact-${field}-error`} className="mt-1 text-sm font-medium text-foreground">{errors[field]}</p>;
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
      const payload = (await response.json()) as { ok?: boolean; error?: string;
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
      setStatus("sent");
      setMessage("Message sent. I’ll reply if I can help.");
      // Analytics is best effort and must never affect delivery or expose form data.
      try {
        const url = new URL(window.location.href);
        if (payload.ok === true && url.pathname === "/contact" && isReviewedVercelPublicPage(url) && !isOptedOut(url)) {
          track("contact_submitted", { page: "/contact" });
        }
      } catch {
        // A measurement failure does not change the accepted message.
      }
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
      className="relative scroll-mt-24 flex max-w-xl flex-col gap-4 lg:max-w-none"
    >
      <h2 id="access" className="flex scroll-mt-24 items-center gap-2 text-xl font-semibold">
        <Mail size={20} className="shrink-0 text-accent" aria-hidden="true" />
        Send a message
      </h2>
      <p className="text-sm text-muted">All fields are required.</p>
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium">Name</label>
          <input id="contact-name" required minLength={minNameLength} maxLength={EMAIL_MAX.name} name="name" autoComplete="name" className={`${fieldClass} mt-1.5 block w-full`} {...fieldFeedback("name")} />
          <p id="contact-name-hint" className="mt-1 text-sm text-muted">{minNameLength} to {EMAIL_MAX.name} characters.</p>
          {errorMessage("name")}
        </div>
        <div className="min-w-0">
          <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
          <input id="contact-email" required maxLength={EMAIL_MAX.email} name="email" type="email" autoComplete="email" className={`${fieldClass} mt-1.5 block w-full`} {...fieldFeedback("email")} />
          {errorMessage("email")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
        <p id="contact-message-hint" className="mt-1 text-sm text-muted">{minMessageLength} to {EMAIL_MAX.message.toLocaleString("en-US")} characters.</p>
        <textarea
          id="contact-message"
          required
          minLength={minMessageLength}
          maxLength={EMAIL_MAX.message}
          name="message"
          key={selectedPlaybook ?? "general"}
          defaultValue={selectedPlaybook ? `I'd like to learn more about ${selectedPlaybook}. ` : (startingMessage ?? "")}
          placeholder="What would you like to discuss?"
          rows={5}
          className="mt-1.5 block w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground outline-none focus:border-accent"
          {...fieldFeedback("message")}
        />
        {errorMessage("message")}
      </div>
      <p className="text-sm leading-6 text-muted">
        I use your email to reply to your message.{" "}
        <Link href="/privacy#messages" className="text-foreground underline underline-offset-4">Privacy</Link>
      </p>
      <button
        type="submit"
        aria-disabled={status === "sending"}
        aria-busy={status === "sending"}
        className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-primary-hover aria-disabled:cursor-wait aria-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
      >
        <span className="sr-only">Send message</span>
        <span aria-hidden="true">
          {status === "sending" ? "Sending…" : "Send message"}
        </span>
      </button>
      <p className="text-xs leading-5 text-muted">
        I review requests for work examples individually.
      </p>
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={message ? "rounded-xl border border-border bg-card p-4 text-sm leading-6" : ""}
      >
        {message ? (
          <>
            <p className="flex items-center gap-2 font-medium text-foreground">
              {status === "error" && <CircleAlert size={18} className="shrink-0 text-accent" aria-hidden="true" />}
              {status === "sent" && <CircleCheck size={18} className="shrink-0 text-accent" aria-hidden="true" />}
              {status === "error" ? "Message not sent" : status === "sent" ? "Message sent" : "Sending"}
            </p>
            <p className="mt-1 text-muted">{message}</p>
          </>
        ) : null}
      </div>
      <a
        href={linkedinProfile.href}
        className="inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <span aria-hidden="true" className="size-[18px] shrink-0 bg-current" style={{ mask: "url(/logos/social/linkedin.svg) center / contain no-repeat", WebkitMask: "url(/logos/social/linkedin.svg) center / contain no-repeat" }} />
        Message me on LinkedIn
      </a>
    </form>
  );
}
