"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Earth, GraduationCap, Loader2 } from "lucide-react";
import { enquiryTypes, sendEnquiry, type EnquiryAudience, type EnquiryField, type EnquiryTypeId } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { Field, inputClass } from "./FormField";

type Status = "idle" | "sending" | "sent" | "error";

const audienceLabels: Record<EnquiryAudience, string> = {
  business: "For businesses",
  individual: "For individuals",
};

const modalInputClass =
  "w-full rounded-2xl border border-white bg-white px-4 py-3 text-sm text-ink-950 shadow-[0_1px_0_rgb(8_12_40/0.04),0_8px_24px_-18px_rgb(8_12_40/0.45)] placeholder:text-ink-400 outline-none transition focus:border-palm-400 focus:ring-4 focus:ring-palm-400/20";

const modalLabelClass = "mb-1.5 block text-[0.68rem] font-semibold tracking-[0.16em] text-ink-500 uppercase";

const modalTypeMeta: Partial<Record<EnquiryTypeId, { icon: typeof GraduationCap; hint: string }>> = {
  course: { icon: GraduationCap, hint: "Programmes, schedules and fees" },
  study: { icon: Earth, hint: "Destinations, intakes and applications" },
};

type EnquiryFormProps = {
  types: EnquiryTypeId[];
  grouped?: boolean;
  variant?: "default" | "modal";
};

export function EnquiryForm({ types, grouped = false, variant = "default" }: EnquiryFormProps) {
  const uid = useId();
  const isModal = variant === "modal";
  const options = enquiryTypes.filter((t) => types.includes(t.id));
  const [selected, setSelected] = useState<EnquiryTypeId>(options[0].id);
  const [status, setStatus] = useState<Status>("idle");
  const current = options.find((t) => t.id === selected) ?? options[0];
  const isBusiness = current.audience === "business";
  const fieldClass = isModal ? modalInputClass : inputClass;
  const labelClass = isModal ? modalLabelClass : undefined;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

    setStatus("sending");
    try {
      await sendEnquiry(`${current.subject} | ${site.legalName} website`, { enquiryType: current.subject, ...data });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[28rem] flex-col items-center justify-center text-center">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="size-9" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold text-ink-950">Thank you!</h3>
        <p className="mt-2 max-w-sm text-ink-500">
          Your enquiry is on its way. Our team will review your requirements and get back to you with the appropriate next steps.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-sm font-semibold text-palm-700 hover:text-palm-600"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const groups: { audience: EnquiryAudience | null; items: typeof options }[] = grouped
    ? (["business", "individual"] as const).map((audience) => ({ audience, items: options.filter((o) => o.audience === audience) }))
    : [{ audience: null, items: options }];

  return (
    <form onSubmit={handleSubmit} className={`grid gap-4 ${isModal ? "sm:grid-cols-2 sm:gap-5" : "sm:grid-cols-2"}`}>
      <p className={`text-xs text-ink-400 sm:col-span-2 ${isModal ? "text-[0.7rem] tracking-[0.08em] uppercase" : ""}`}>
        Fields marked <span className="text-rose-500">*</span> are required.
      </p>

      {options.length > 1 && (
        <div role="radiogroup" aria-label="Enquiry type" className="space-y-3 sm:col-span-2">
          {isModal ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {options.map((option) => {
                const meta = modalTypeMeta[option.id];
                const Icon = meta?.icon ?? GraduationCap;
                const active = selected === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelected(option.id)}
                    className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-left transition duration-300 ${
                      active
                        ? "border-transparent bg-ink-950 text-white shadow-lg shadow-palm-900/20"
                        : "border-ink-100/80 bg-white text-ink-700 hover:border-palm-400/50 hover:shadow-md hover:shadow-palm-600/10"
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        active ? "bg-palm-gradient text-white" : "bg-palm-50 text-palm-700"
                      }`}
                    >
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{option.label}</span>
                      {meta && <span className={`mt-0.5 block text-xs ${active ? "text-palm-200" : "text-ink-400"}`}>{meta.hint}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.audience ?? "all"}>
                {group.audience && (
                  <p className="mb-2 text-[0.65rem] font-semibold tracking-[0.18em] text-ink-400 uppercase">{audienceLabels[group.audience]}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  {group.items.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected === option.id}
                      onClick={() => setSelected(option.id)}
                      className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-[color,background-color,border-color,box-shadow] duration-300 ${
                        selected === option.id
                          ? "border-transparent bg-palm-gradient text-white shadow-md shadow-palm-600/25"
                          : "border-ink-100 bg-ink-50/60 text-ink-500 hover:border-palm-400/40 hover:text-ink-900"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <Field label="Full name" htmlFor={`${uid}-name`} labelClassName={labelClass} required>
        <input id={`${uid}-name`} name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
      </Field>
      <Field label={isBusiness ? "Work email" : "Email"} htmlFor={`${uid}-email`} labelClassName={labelClass} required>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={isBusiness ? "you@company.com" : "you@example.com"}
          className={fieldClass}
        />
      </Field>
      <Field label="Phone / WhatsApp" htmlFor={`${uid}-phone`} labelClassName={labelClass} required>
        <input id={`${uid}-phone`} name="phone" type="tel" required autoComplete="tel" placeholder="+971 50 123 4567" className={fieldClass} />
      </Field>
      {isBusiness ? (
        <Field label="Company" htmlFor={`${uid}-company`} labelClassName={labelClass} required>
          <input id={`${uid}-company`} name="company" required autoComplete="organization" placeholder="Company name" className={fieldClass} />
        </Field>
      ) : (
        <Field label="Country of residence" htmlFor={`${uid}-country`} labelClassName={labelClass} required>
          <input
            id={`${uid}-country`}
            name="country"
            required
            autoComplete="country-name"
            placeholder="e.g. United Arab Emirates"
            className={fieldClass}
          />
        </Field>
      )}

      {current.fields.map((field, i) => (
        <EnquiryInput
          key={`${current.id}-${field.name}`}
          id={`${uid}-${field.name}`}
          field={field}
          wide={current.fields.length % 2 === 1 && i === current.fields.length - 1}
          inputClassName={fieldClass}
          labelClassName={labelClass}
        />
      ))}

      <Field label={current.messageLabel} htmlFor={`${uid}-message`} className="sm:col-span-2" labelClassName={labelClass} required>
        <textarea
          key={current.id}
          id={`${uid}-message`}
          name="message"
          required
          rows={isModal ? 3 : 4}
          placeholder={current.messagePlaceholder}
          className={`${fieldClass} resize-none`}
        />
      </Field>

      {isModal ? (
        <div className="space-y-3 sm:col-span-2">
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-palm-gradient px-7 py-3.5 font-semibold text-white shadow-lg shadow-palm-600/30 transition-shadow hover:shadow-palm-400/50 disabled:opacity-70"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send enquiry <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
          <p className="text-center text-xs text-ink-400">Your details stay confidential and are used only to respond to your enquiry.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-400">Your details stay confidential and are used only to respond to your enquiry.</p>
          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-palm-gradient px-7 py-3.5 font-semibold text-white shadow-lg shadow-palm-600/30 transition-shadow hover:shadow-palm-400/50 disabled:opacity-70"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send enquiry <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-rose-600 sm:col-span-2">
          Something went wrong. Please try again or email us at {site.email}.
        </p>
      )}
    </form>
  );
}

function EnquiryInput({
  id,
  field,
  wide,
  inputClassName,
  labelClassName,
}: {
  id: string;
  field: EnquiryField;
  wide: boolean;
  inputClassName: string;
  labelClassName?: string;
}) {
  return (
    <Field
      label={field.label}
      htmlFor={id}
      className={wide ? "sm:col-span-2" : ""}
      labelClassName={labelClassName}
      required={Boolean(field.required)}
    >
      {field.kind === "select" ? (
        <select id={id} name={field.name} required={field.required} defaultValue="" className={inputClassName}>
          <option value="" disabled>
            Select an option
          </option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          name={field.name}
          type={field.kind}
          min={field.kind === "number" ? 1 : undefined}
          required={field.required}
          placeholder={field.placeholder}
          className={inputClassName}
        />
      )}
    </Field>
  );
}
