"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SITE_CONFIG } from "@/lib/constants";
import { contactFormSchema, type ContactFormSchema } from "@/lib/validation";
import { buildMailtoUrl, cn } from "@/lib/utils";
import { PageContainer } from "@/components/layout/PageContainer";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

type SubmitState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; mailtoUrl: string };

export function Contact() {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const watchedValues = useWatch({ control });
  const fallbackMailto = buildMailtoUrl({
    to: personalInfo.email,
    subject: watchedValues.subject || "Portfolio Inquiry",
    body: watchedValues.message
      ? `Hi Shiva,\n\n${watchedValues.message}\n\n— ${watchedValues.name || ""}`
      : undefined,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (values: ContactFormSchema) => {
    setSubmitState({ status: "idle" });

    try {
      const response = await fetch(SITE_CONFIG.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          _subject: `[Portfolio] ${values.subject}`,
          _captcha: "false",
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
      };

      if (
        response.ok &&
        (payload.success === true || payload.success === "true")
      ) {
        setSubmitState({
          status: "success",
          message:
            "Your message has been delivered. Thanks for reaching out — I will respond to your email soon.",
        });
        reset();
      } else {
        setSubmitState({
          status: "error",
          message:
            "The message service could not complete delivery right now. Please use the email app fallback below.",
          mailtoUrl: buildMailtoUrl({
            to: personalInfo.email,
            subject: values.subject,
            body: `From: ${values.name} (${values.email})\n\n${values.message}`,
          }),
        });
      }
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error prevented delivery. You can send your message directly via your email client instead.",
        mailtoUrl: buildMailtoUrl({
          to: personalInfo.email,
          subject: values.subject,
          body: `From: ${values.name} (${values.email})\n\n${values.message}`,
        }),
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-subtle)] bg-[#FAF8F5] py-20 lg:py-28"
    >
      <PageContainer>
        {/* Dramatic high-contrast dark invitation showcase container */}
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#151210] p-6 shadow-[0_32px_80px_-30px_rgba(23,20,18,0.45)] sm:p-10 lg:p-12">
            <div
              className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(232,80,58,0.34),transparent_65%)] blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(20,90,82,0.32),transparent_65%)] blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left dark invitation column */}
              <div className="space-y-6 text-white lg:col-span-5">
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#FF8A75] uppercase">
                  05 — Contact
                </p>
                <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">
                  Have an interesting problem to solve?
                </h2>
                <p className="text-sm leading-relaxed text-[#CFC6BF] sm:text-base">
                  I&apos;m always interested in building useful products, exploring new technologies, and connecting with people working on meaningful software.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3.5">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#FF8A75]" aria-hidden="true" />
                      <span className="truncate text-sm font-medium text-white">
                        {personalInfo.email}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[10px] font-medium text-white transition-colors hover:bg-[#E8503A]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#6EE7B7]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-[#CFC6BF]">
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2 transition-colors hover:border-[#E8503A] hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#FF8A75]" aria-hidden="true" />
                      {personalInfo.phone}
                    </a>
                    <span className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2">
                      <MapPin className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <SocialLinks
                    links={personalInfo.socials.filter((s) => s.id !== "email")}
                  />
                </div>
              </div>

              {/* Right crisp pure-white elevated form card */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-5 rounded-3xl bg-white p-6 text-[var(--text-primary)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] sm:p-8"
                  aria-label="Contact form"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        {...register("name")}
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[#F9F7F4] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:bg-white focus:outline-none",
                          errors.name ? "border-rose-500" : "border-[var(--border-strong)]",
                        )}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="text-xs font-medium text-rose-600">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        {...register("email")}
                        className={cn(
                          "h-11 w-full rounded-xl border bg-[#F9F7F4] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:bg-white focus:outline-none",
                          errors.email ? "border-rose-500" : "border-[var(--border-strong)]",
                        )}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="text-xs font-medium text-rose-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Role opportunity, collaboration, or inquiry"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                      {...register("subject")}
                      className={cn(
                        "h-11 w-full rounded-xl border bg-[#F9F7F4] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:bg-white focus:outline-none",
                        errors.subject ? "border-rose-500" : "border-[var(--border-strong)]",
                      )}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" role="alert" className="text-xs font-medium text-rose-600">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Share details about your team, problem, or idea..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      {...register("message")}
                      className={cn(
                        "w-full resize-y rounded-xl border bg-[#F9F7F4] px-3.5 py-3 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] focus:bg-white focus:outline-none",
                        errors.message ? "border-rose-500" : "border-[var(--border-strong)]",
                      )}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="text-xs font-medium text-rose-600">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {submitState.status === "success" && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-xl border border-[var(--border-tertiary)] bg-[var(--tint-tertiary)] p-4 text-sm text-[#164A42]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>{submitState.message}</p>
                    </div>
                  )}

                  {submitState.status === "error" && (
                    <div
                      role="alert"
                      className="space-y-2 rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-800"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <p>{submitState.message}</p>
                      </div>
                      <a
                        href={submitState.mailtoUrl}
                        className="inline-flex items-center gap-1.5 font-mono text-xs underline underline-offset-4 hover:text-rose-950"
                      >
                        Open pre-filled email draft
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full rounded-xl sm:w-auto"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>

                    <a
                      href={fallbackMailto}
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Or email directly
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </PageContainer>
    </section>
  );
}
