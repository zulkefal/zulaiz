"use client";

import { useState, type FormEvent } from "react";
import { useForm } from "@formspree/react";
import {
  CheckCircleIcon,
  CircleNotchIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import {
  buildPayload,
  validate,
  FORMSPREE_ENDPOINT,
  FORMSPREE_FORM_ID,
  type FieldErrors,
} from "@/lib/formspree";
import { serviceOptions, type ContactInput } from "@/lib/contact";
import { site } from "@/lib/site";
import { Button } from "@/components/ui";

const FIELD_KEYS = [
  "name",
  "email",
  "company",
  "website",
  "target",
  "service",
] as const satisfies readonly (keyof ContactInput)[];

const field =
  "w-full rounded-input border border-line-strong bg-raised px-3.5 py-2.5 text-base text-text placeholder:text-subtle transition-colors focus:border-accent focus:outline-none";

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label htmlFor={htmlFor} className="text-sm font-semibold text-text">
      {children}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1.5 text-sm text-accent">
      <WarningCircleIcon weight="fill" aria-hidden className="size-4 shrink-0" />
      {message}
    </p>
  );
}

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto sm:justify-self-start">
      {pending ? (
        <>
          <CircleNotchIcon
            weight="bold"
            aria-hidden
            className="size-4 animate-spin"
          />
          Sending
        </>
      ) : (
        "Get 5 free leads"
      )}
    </Button>
  );
}

export function DemoForm() {
  /* Our pre-flight errors. Formspree's own errors live on state.errors. */
  const [localErrors, setLocalErrors] = useState<FieldErrors>({});
  const [state, submit] = useForm(FORMSPREE_FORM_ID, {
    ...(FORMSPREE_ENDPOINT ? { endpoint: FORMSPREE_ENDPOINT } : {}),
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.submitting) return;

    const form = new FormData(event.currentTarget);
    const result = validate({
      name: form.get("name"),
      email: form.get("email"),
      company: form.get("company"),
      website: form.get("website") || undefined,
      target: form.get("target"),
      service: form.get("service"),
    });

    if (!result.ok) {
      setLocalErrors(result.fieldErrors);
      return;
    }

    setLocalErrors({});
    await submit(buildPayload(result.data));
  }

  if (state.succeeded) {
    return (
      <div className="accent-wash rounded-card border border-accent-line p-8">
        <CheckCircleIcon weight="duotone" aria-hidden className="size-9 text-accent" />
        <h2 className="mt-4 text-2xl font-semibold">Request received</h2>
        <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-muted">
          Thanks. We will reply by email, usually within a few hours, and ask
          about anything in your target that is unclear.
        </p>
      </div>
    );
  }

  /* Ours first, then anything Formspree rejected on the same field. */
  const err: FieldErrors = { ...localErrors };
  for (const key of FIELD_KEYS) {
    if (!err[key]) {
      const message = state.errors?.getFieldErrors(key)[0]?.message;
      if (message) err[key] = message;
    }
  }

  const formErrors = state.errors?.getFormErrors() ?? [];

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      {formErrors.length ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-input border border-accent-line bg-accent-soft px-4 py-3 text-sm text-text"
        >
          <WarningCircleIcon weight="fill" aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
          {formErrors[0].message} If this keeps happening, email {site.email}
          and we will pick it up from there.
        </p>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <Label htmlFor="name">Your name</Label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!err.name}
            aria-describedby={err.name ? "name-error" : undefined}
            className={field}
          />
          <FieldError id="name-error" message={err.name} />
        </div>

        <div className="grid content-start gap-2">
          <Label htmlFor="email">Work email</Label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!err.email}
            aria-describedby={err.email ? "email-error" : undefined}
            className={field}
          />
          <FieldError id="email-error" message={err.email} />
        </div>

        <div className="grid content-start gap-2">
          <Label htmlFor="company">Company</Label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            required
            aria-invalid={!!err.company}
            aria-describedby={err.company ? "company-error" : undefined}
            className={field}
          />
          <FieldError id="company-error" message={err.company} />
        </div>

        <div className="grid content-start gap-2">
          <Label htmlFor="website">Website URL</Label>
          <input
            id="website"
            name="website"
            autoComplete="url"
            className={field}
          />
          <p className="text-sm text-subtle">Optional, but it helps us match your target.</p>
        </div>
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="target">Who do you want to reach?</Label>
        <textarea
          id="target"
          name="target"
          rows={4}
          required
          aria-invalid={!!err.target}
          aria-describedby={err.target ? "target-error target-hint" : "target-hint"}
          className={`${field} resize-y`}
        />
        <p id="target-hint" className="text-sm text-subtle">
          Job titles, industries, company sizes and locations. For customer
          support, tell us what your inbox looks like.
        </p>
        <FieldError id="target-error" message={err.target} />
      </div>

      <div className="grid content-start gap-2">
        <Label htmlFor="service">Service needed</Label>
        <select
          id="service"
          name="service"
          defaultValue=""
          required
          aria-invalid={!!err.service}
          aria-describedby={err.service ? "service-error" : undefined}
          className={field}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldError id="service-error" message={err.service} />
      </div>

      <SubmitButton pending={state.submitting} />
    </form>
  );
}
