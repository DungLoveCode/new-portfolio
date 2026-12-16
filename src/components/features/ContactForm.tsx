"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/config/site";

const hints = {
  name: "Enter your name, up to 80 characters.",
  email: "Enter a valid email address so I can reply.",
  message: "Write a message of up to 1,200 characters.",
};
type FieldName = keyof typeof hints;
type Status = "idle" | "sending" | "sent" | "failed" | "limited";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldName[]>([]);
  const requestId = useRef<string | undefined>(undefined);
  const pending = useRef(false);
  const busy = status === "sending";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    function showErrors(fields: FieldName[]) {
      setErrors(fields);
      form.querySelector<HTMLElement>(`[name="${fields[0]}"]`)?.focus();
      setStatus("idle");
    }
    const fields = Object.keys(hints) as FieldName[];
    const invalid = fields.filter((name) =>
      form.querySelector(`[name="${name}"]:invalid`),
    );
    if (invalid.length) return showErrors(invalid);
    const data = Object.fromEntries(new FormData(form));
    pending.current = true;
    setStatus("sending");
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, requestId: requestId.current }),
        signal: AbortSignal.timeout(12000),
      });
      const result = await response.json();
      if (response.ok && result.ok === true) {
        form.reset();
        requestId.current = undefined;
        setErrors([]);
        setStatus("sent");
      } else if (
        response.status === 422 &&
        Array.isArray(result.fields) &&
        result.fields.length
      ) {
        showErrors(fields.filter((name) => result.fields.includes(name)));
      } else {
        setStatus(response.status === 429 ? "limited" : "failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      pending.current = false;
    }
  }
  return (
    <form
      data-sent={status === "sent"}
      className="letter"
      method="post"
      action="/api/contact"
      noValidate
      onSubmit={submit}
      onInput={(event) => {
        requestId.current = undefined;
        setStatus("idle");
        const name = (event.target as HTMLInputElement).name;
        setErrors((current) => current.filter((field) => field !== name));
      }}
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        hidden
      />
      <div className="mb-6 flex items-center justify-between">
        <p className="font-heading text-3xl italic tracking-tight">
          Dear Dung,
        </p>
        <div className="stamp">
          <Image
            src="/branding/symbol-cobalt.svg"
            alt=""
            width={38}
            height={38}
          />
        </div>
      </div>
      <FieldGroup className="gap-4">
        <Field>
          <FieldLabel htmlFor="name-field">Name</FieldLabel>
          <Input
            id="name-field"
            name="name"
            readOnly={busy}
            aria-invalid={errors.includes("name")}
            aria-describedby={
              errors.includes("name") ? "name-error" : undefined
            }
            autoComplete="name"
            maxLength={80}
            pattern=".*\S.*"
            required
          />
          {errors.includes("name") && (
            <FieldError id="name-error">{hints.name}</FieldError>
          )}
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            readOnly={busy}
            aria-invalid={errors.includes("email")}
            aria-describedby={
              errors.includes("email") ? "email-error" : undefined
            }
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
          {errors.includes("email") && (
            <FieldError id="email-error">{hints.email}</FieldError>
          )}
        </Field>
        <Field>
          <FieldLabel htmlFor="message">Message</FieldLabel>
          <Textarea
            id="message"
            className="min-h-28"
            name="message"
            readOnly={busy}
            aria-invalid={errors.includes("message")}
            aria-describedby={
              errors.includes("message") ? "message-error" : undefined
            }
            maxLength={1200}
            required
            onChange={(event) =>
              event.currentTarget.setCustomValidity(
                event.currentTarget.value.trim()
                  ? ""
                  : "Please enter a message.",
              )
            }
          />
          {errors.includes("message") && (
            <FieldError id="message-error">{hints.message}</FieldError>
          )}
        </Field>
        <div>
          <Button type="submit" className="send" size="lg" disabled={busy}>
            {busy ? "Sending…" : "Send message"}
          </Button>
          <output className="block mt-3 text-sm" aria-live="polite">
            {status === "idle" && "I’ll reply to the email address you enter."}
            {busy && "Sending your message…"}
            {status === "sent" && "Thanks for writing! Your message was sent."}
            {status === "limited" &&
              "Please wait a minute before trying again. Your message is still here."}
            {status === "failed" && (
              <>
                I couldn’t confirm the send. Try again or{" "}
                <a className="underline" href={`mailto:${site.email}`}>
                  email me directly
                </a>
                .
              </>
            )}
          </output>
        </div>
      </FieldGroup>
    </form>
  );
}
