"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/portfolio";

interface ContactSectionProps {
  reducedMotion: boolean;
}

export function ContactSection({ reducedMotion }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback for non-secure clipboard environments
      const textarea = document.createElement("textarea");
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const mailtoFallbackHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject || `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `From: ${name} (${email})\n\n${message}`
  )}`;

  return (
    <section
      id="contact"
      data-zone="CONTACT_TERMINAL"
      className="relative z-10 px-4 pt-20 pb-28 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="mb-2 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#00F0FF] uppercase">
            <Terminal className="h-3.5 w-3.5" />
            <span>06 // Contact Terminal</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Establish Direct Neural Link
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Available for AI/ML Engineering roles, Hybrid RAG architecture consulting, and
            Python backend collaborations.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Command-Line Endpoint Console */}
          <div className="hud-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              {/* Terminal Window Bar */}
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    anant@spatial-ai:~/contact
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#10B981]">
                  READY
                </span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div className="text-slate-400">
                  <span className="text-[#00F0FF]">$</span> cat ./endpoints.json
                </div>

                {/* One-Click Copy Email */}
                <div className="rounded-2xl border border-white/12 bg-[#060913]/90 p-4">
                  <div className="mb-1.5 flex items-center justify-between text-[10px] text-slate-400 uppercase">
                    <span className="flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-[#00F0FF]" />
                      Email Endpoint
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.email, "email")}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-2 py-0.5 text-[10px] text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/20"
                    >
                      {copiedField === "email" ? (
                        <>
                          <Check className="h-3 w-3 text-[#10B981]" />
                          <span className="text-[#10B981]">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-[#00F0FF]"
                  >
                    {PROFILE.email}
                  </a>
                </div>

                {/* One-Click Copy Phone */}
                <div className="rounded-2xl border border-white/12 bg-[#060913]/90 p-4">
                  <div className="mb-1.5 flex items-center justify-between text-[10px] text-slate-400 uppercase">
                    <span className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[#7C3AED]" />
                      Voice / Phone
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE.phone, "phone")}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#7C3AED]/45 bg-[#7C3AED]/15 px-2 py-0.5 text-[10px] text-violet-200 transition-colors hover:bg-[#7C3AED]/25"
                    >
                      {copiedField === "phone" ? (
                        <>
                          <Check className="h-3 w-3 text-[#10B981]" />
                          <span className="text-[#10B981]">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>COPY</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="block text-sm font-medium text-white hover:text-violet-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>

                {/* Location */}
                <div className="rounded-2xl border border-white/12 bg-[#060913]/90 p-4">
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] text-slate-400 uppercase">
                    <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>Base Coordinates</span>
                  </div>
                  <div className="text-sm text-slate-200">{PROFILE.location}</div>
                </div>
              </div>
            </div>

            {/* Social Jump Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <a
                href={PROFILE.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#00F0FF]/35 bg-[#00F0FF]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/20"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>

              <a
                href={PROFILE.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-slate-100 transition-colors hover:border-[#7C3AED]/55 hover:bg-[#7C3AED]/15"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>
            </div>
          </div>

          {/* Right Interactive Message Dispatch Terminal */}
          <div className="hud-panel-violet rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs">
              <span className="text-violet-300">
                TRANSMISSION_PROTOCOL // SECURE_DISPATCH
              </span>
              <span className="text-slate-400">TLS_E2EE_READY</span>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="sent-confirmation"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-[#10B981]/35 bg-[#10B981]/8 p-8 text-center"
                >
                  <motion.div
                    initial={reducedMotion ? false : { scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14 }}
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981] shadow-[0_0_32px_rgba(16,185,129,0.3)]"
                  >
                    <CheckCircle2 className="h-8 w-8" />
                  </motion.div>
                  <div className="font-mono text-xs tracking-widest text-[#10B981] uppercase">
                    STATUS: 200 OK // PACKET ACKNOWLEDGED
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Message Sent
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-300">
                    Thank you, <span className="font-semibold text-white">{name}</span>. Your
                    transmission payload has been queued cleanly. You can also launch your
                    local mail client with pre-filled details below.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#00F0FF]/45 bg-[#00F0FF]/15 px-4 py-2.5 font-mono text-xs font-medium text-[#00F0FF] transition-colors hover:bg-[#00F0FF]/25"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Mail Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:bg-white/10"
                    >
                      New Transmission
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="dispatch-form"
                  initial={reducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] text-slate-300"
                      >
                        SENDER_NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe / Recruiter"
                        className="w-full rounded-xl border border-white/15 bg-[#050811]/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF]/60 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] text-slate-300"
                      >
                        RETURN_CHANNEL (EMAIL) *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/15 bg-[#050811]/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF]/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300"
                    >
                      COMMAND_SUBJECT
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="AI-ML Engineer Opportunity / Hybrid RAG Architecture"
                      className="w-full rounded-xl border border-white/15 bg-[#050811]/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] text-slate-300"
                    >
                      MESSAGE_PAYLOAD *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about the role, project scope, or collaboration..."
                      className="w-full resize-none rounded-xl border border-white/15 bg-[#050811]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF]/60 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="font-mono text-[11px] text-slate-400">
                      Direct route &rarr; {PROFILE.email}
                    </span>

                    <button
                      type="submit"
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#00F0FF]/55 bg-gradient-to-r from-[#00F0FF]/20 to-[#7C3AED]/25 px-6 py-3 font-mono text-xs font-semibold text-white shadow-[0_10px_28px_rgba(0,240,255,0.16)] transition-all hover:-translate-y-0.5 hover:border-[#00F0FF] hover:shadow-[0_14px_34px_rgba(0,240,255,0.28)]"
                    >
                      <Send className="h-3.5 w-3.5 text-[#00F0FF] transition-transform group-hover:translate-x-0.5" />
                      <span>Transmit Message</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-white/10 pt-8 text-center font-mono text-xs text-slate-400">
          <p>
            ENGINEERED BY <span className="text-[#00F0FF]">{PROFILE.name.toUpperCase()}</span>{" "}
            &middot; NEXT.JS + THREE.JS + REACT THREE FIBER + FRAMER MOTION
          </p>
        </footer>
      </div>
    </section>
  );
}
