"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import { LINKS, PROFILE } from "@/data/profile";
import { DotFieldCanvas } from "./DotFieldCanvas";

const TOPICS = [
  "Backend & Rust/Python",
  "Kubernetes & GitOps",
  "AI / RAG Systems",
  "A full-time SDE role",
  "Just saying hi",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Backend & Rust/Python");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email, and a short message.",
      });
      return;
    }

    setStatus({ type: "submitting", text: "Sending..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, company }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Something went wrong. Feel free to email directly.",
        });
        return;
      }
      setStatus({
        type: "success",
        text: data.message || "Message received! I'll reply shortly.",
      });
      window.dispatchEvent(new CustomEvent("dotfield:ripple", { detail: { big: true } }));
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: `Could not reach the server. Please email ${PROFILE.email} directly.`,
      });
    }
  };

  const onTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      void handleSubmit();
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8 scroll-mt-20"
    >
      <DotFieldCanvas />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#7f7f88]">
              Let&apos;s Connect
            </span>
            <h2
              id="contact-title"
              className="mt-1 text-3xl sm:text-5xl font-extrabold tracking-tight"
            >
              What&apos;s next?
            </h2>

            <ul className="mt-8 space-y-5">
              {[
                {
                  title: "Scalable APIs & Rust Services",
                  desc: "High-throughput gRPC/REST backends in Rust (Tonic), Python (FastAPI), ZeroMQ, and PostgreSQL.",
                },
                {
                  title: "Kubernetes & GitOps",
                  desc: "Multi-tenant cluster automation with Argo CD, Helm, Keycloak JWT, and OPA RBAC.",
                },
                {
                  title: "AI & RAG Pipelines",
                  desc: "Document intelligence, retrieval pipelines, and self-consistency reasoning workflows.",
                },
                {
                  title: "Senior / SDE Roles",
                  desc: "Looking for an engineer with 5 years of ownership across backend, infra, and mentoring.",
                },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#fff500] shrink-0" />
                  <div>
                    <b className="block text-base text-[#f1f1ec]">{item.title}</b>
                    <span className="text-sm text-[#9d9da5]">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#26262d] space-y-2 font-mono-code text-xs text-[#9d9da5]">
              <div>
                Email:{" "}
                <a
                  href={LINKS.email}
                  className="text-[#f1f1ec] hover:text-[#fff500] underline decoration-[#26262d] underline-offset-4"
                >
                  {PROFILE.email}
                </a>
              </div>
              <div>
                Phone:{" "}
                <a
                  href={LINKS.phone}
                  className="text-[#f1f1ec] hover:text-[#fff500]"
                >
                  {PROFILE.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-[#26262d] bg-[#15151a] p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-xs font-mono-code text-[#9d9da5]">
                Name
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-xl border border-[#26262d] bg-[#0e0e11] px-3.5 py-2.5 text-sm text-[#f1f1ec] placeholder-[#52525c] focus:border-[#fff500] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-mono-code text-[#9d9da5]">
                Email
                <input
                  type="email"
                  required
                  maxLength={200}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-xl border border-[#26262d] bg-[#0e0e11] px-3.5 py-2.5 text-sm text-[#f1f1ec] placeholder-[#52525c] focus:border-[#fff500] focus:outline-none"
                />
              </label>
            </div>

            <fieldset>
              <legend className="text-xs font-mono-code text-[#9d9da5] mb-2">
                What&apos;s it about?
              </legend>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((t) => {
                  const selected = topic === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      aria-pressed={selected}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? "bg-[#fff500] text-[#0e0e11]"
                          : "border border-[#2c2c34] bg-[#0e0e11] text-[#9d9da5] hover:text-[#f1f1ec]"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="block text-xs font-mono-code text-[#9d9da5]">
              Message
              <textarea
                required
                rows={4}
                maxLength={4000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={onTextareaKeyDown}
                placeholder="Tell me what you're building or the role you have in mind..."
                className="mt-1.5 w-full rounded-xl border border-[#26262d] bg-[#0e0e11] px-3.5 py-2.5 text-sm text-[#f1f1ec] placeholder-[#52525c] focus:border-[#fff500] focus:outline-none resize-y"
              />
            </label>

            {/* Honeypot */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="sr-only"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-code text-[11px] text-[#7f7f88]">
                Tip: press ⌘ / Ctrl + Enter to send
              </span>

              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="inline-flex items-center gap-2 rounded-full bg-[#fff500] px-5 py-2.5 text-sm font-bold text-[#0e0e11] transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
              >
                <span>{status.type === "submitting" ? "Sending..." : "Send message"}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>

            {status.text && (
              <div
                role="status"
                className={`rounded-xl border px-4 py-2.5 text-sm ${
                  status.type === "success"
                    ? "border-[#fff500]/40 bg-[#fff500]/10 text-[#fff500]"
                    : "border-red-500/40 bg-red-500/10 text-red-300"
                }`}
              >
                {status.text}
              </div>
            )}

            <div className="pt-4 border-t border-[#26262d] flex flex-wrap items-center gap-2.5 text-xs font-mono-code text-[#7f7f88]">
              <span className="mr-auto">Prefer a DM?</span>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="dm-pill rounded-full border border-[#26262d] px-3.5 py-1.5 text-[#f1f1ec]"
              >
                LinkedIn ↗
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="dm-pill rounded-full border border-[#26262d] px-3.5 py-1.5 text-[#f1f1ec]"
              >
                GitHub ↗
              </a>
              <a
                href={LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="dm-pill rounded-full border border-[#26262d] px-3.5 py-1.5 text-[#f1f1ec]"
              >
                X ↗
              </a>
              <a
                href={LINKS.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="dm-pill rounded-full border border-[#26262d] px-3.5 py-1.5 text-[#f1f1ec]"
              >
                LeetCode ↗
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
