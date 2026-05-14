"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

const budgets = ["<$25k", "$25k – $75k", "$75k – $150k", "$150k – $500k", "$500k+"];
const services = [
  "iOS app",
  "Android app",
  "Cross-platform app",
  "Web app / SaaS",
  "Backend / API",
  "Cloud / DevOps",
  "Not sure yet",
];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!data.get("name")?.toString().trim()) next.name = "Required";
    const email = data.get("email")?.toString().trim() ?? "";
    if (!email) next.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Invalid email";
    if (!data.get("message")?.toString().trim()) next.message = "Required";

    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("submitting");
    // In production this would POST to /api/contact. For now we simulate.
    setTimeout(() => {
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    }, 700);
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/5 p-8">
        <span className="grid place-items-center w-12 h-12 rounded-full bg-success text-white">
          <CheckCircle2 size={22} />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-ink">Message received.</h2>
        <p className="mt-2 text-muted leading-relaxed">
          A senior team member will reply within 24 hours. Watch your inbox — including spam, just in case.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-primary hover:underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-border bg-white p-7 md:p-8 shadow-soft"
    >
      <h2 className="text-xl font-extrabold text-ink">Tell us about the project</h2>
      <p className="mt-1.5 text-sm text-muted">Five fields. Three minutes, tops.</p>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Your name" name="name" placeholder="Alex Chen" error={errors.name} required />
        <Field
          label="Work email"
          name="email"
          type="email"
          placeholder="you@company.com"
          error={errors.email}
          required
        />
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Company" name="company" placeholder="Acme Inc." />
        <SelectField
          label="What do you need?"
          name="service"
          options={services}
          defaultLabel="Pick a service"
        />
      </div>

      <div className="mt-5">
        <SelectField
          label="Approx. budget"
          name="budget"
          options={budgets}
          defaultLabel="Optional"
        />
      </div>

      <div className="mt-5">
        <label className="block text-sm font-semibold text-ink mb-1.5" htmlFor="message">
          What are you building?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="A few sentences about the product, the audience, and the deadline."
          className={`w-full rounded-[10px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors resize-y ${
            errors.message ? "border-danger" : "border-border"
          }`}
        />
        {errors.message ? (
          <p className="mt-1.5 text-xs text-danger">{errors.message}</p>
        ) : null}
      </div>

      <Button
        type="submit"
        size="lg"
        className="mt-7 w-full sm:w-auto"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send message"}
        <ArrowRight size={16} />
      </Button>

      <p className="mt-5 text-xs text-muted leading-relaxed">
        By submitting, you agree to our{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-ink">privacy policy</a>.
        We&apos;ll never share your details.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink mb-1.5" htmlFor={name}>
        {label}
        {required ? <span className="text-danger ml-0.5" aria-hidden>*</span> : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={error ? "true" : "false"}
        className={`w-full h-11 rounded-[10px] border bg-white px-4 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors ${
          error ? "border-danger" : "border-border"
        }`}
      />
      {error ? <p className="mt-1.5 text-xs text-danger">{error}</p> : null}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  defaultLabel,
}: {
  label: string;
  name: string;
  options: string[];
  defaultLabel: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink mb-1.5" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue=""
        className="w-full h-11 rounded-[10px] border border-border bg-white px-4 pr-8 text-sm text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235B6B82%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-no-repeat bg-[right_14px_center]"
      >
        <option value="" disabled>
          {defaultLabel}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
