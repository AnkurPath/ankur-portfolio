"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GITOPS_PIPELINE, PROJECTS } from "@/data/profile";

export function ProjectsSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % GITOPS_PIPELINE.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <section
      id="projects-preview"
      aria-labelledby="projects-heading"
      className="border-b border-[#26262d] py-16 sm:py-24 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Part 1: Now Building WeStack + Live Animated GitOps Pipeline Loop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-[#7f7f88]">
                Current Flagship Platform
              </span>
              <h2
                id="projects-heading"
                className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06]"
              >
                Now leading <span className="text-[#fff500]">WeStack</span>
              </h2>
              <p className="mt-2 font-mono-code text-xs sm:text-sm text-[#9d9da5]">
                Staffinity Technologies GmbH · Rust + Kubernetes GitOps
              </p>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#d9d9d4]">
                A multi-tenant Kubernetes GitOps platform engineered for zero-drift cluster automation.
                Combines a high-performance Rust gRPC control plane with Keycloak JWT auth, OPA policy
                enforcement, and automated Argo CD + Helm rollouts.
              </p>

              <ul className="mt-6 border-y border-[#26262d] divide-y divide-[#26262d]">
                <li className="py-3.5">
                  <b className="block text-base text-[#f1f1ec]">Rust (Tonic gRPC) Control Plane</b>
                  <span className="text-sm text-[#9d9da5]">
                    Strongly typed, memory-safe RPC orchestration for tenant cluster operations.
                  </span>
                </li>
                <li className="py-3.5">
                  <b className="block text-base text-[#f1f1ec]">Keycloak JWT + OPA RBAC</b>
                  <span className="text-sm text-[#9d9da5]">
                    Fine-grained policy validation evaluated before every deployment mutation.
                  </span>
                </li>
                <li className="py-3.5">
                  <b className="block text-base text-[#f1f1ec]">Argo CD &amp; Helm Automation</b>
                  <span className="text-sm text-[#9d9da5]">
                    Cut multi-tenant provisioning time from hours down to minutes.
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border-b-2 border-[#fff500] pb-0.5 text-sm font-bold text-[#f1f1ec] transition-colors hover:text-[#fff500]"
              >
                Explore all projects &amp; architecture
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Interactive Animated GitOps Loop */}
          <div
            className="lg:col-span-7 rounded-2xl border border-[#26262d] bg-[#15151a] p-6 sm:p-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 className="text-lg sm:text-xl font-bold text-[#f1f1ec]">
                How a WeStack multi-tenant deploy runs
              </h3>
              <span className="font-mono-code text-[11px] text-[#7f7f88]">
                {paused ? "paused" : "auto-stepping"}
              </span>
            </div>

            <ol className="relative space-y-2 before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-[2px] before:bg-[#26262d]">
              {GITOPS_PIPELINE.map((item, idx) => {
                const isActive = idx === activeStep;
                return (
                  <li key={item.hash}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`w-full text-left relative grid grid-cols-[32px_72px_1fr] items-start gap-3 rounded-xl px-2 py-2.5 transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#1e1e26] ring-1 ring-[#fff500]/50"
                          : "hover:bg-[#1a1a21]"
                      }`}
                    >
                      <span
                        className={`relative z-10 mt-1 ml-[9px] h-3 w-3 rounded-full border-2 transition-all duration-300 ${
                          isActive
                            ? "border-[#fff500] bg-[#fff500] shadow-[0_0_12px_rgba(255,245,0,0.8)] scale-110"
                            : "border-[#9d9da5] bg-[#15151a]"
                        }`}
                      />
                      <span
                        className={`font-mono-code text-xs mt-0.5 ${
                          isActive ? "text-[#fff500]" : "text-[#7f7f88]"
                        }`}
                      >
                        {item.hash}
                      </span>
                      <div>
                        <b
                          className={`block text-sm sm:text-base font-bold ${
                            isActive ? "text-[#fff500]" : "text-[#f1f1ec]"
                          }`}
                        >
                          {item.step}
                        </b>
                        <p className="text-xs sm:text-sm text-[#9d9da5] mt-0.5">
                          {item.detail}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            <p className="mt-4 pt-3 border-t border-[#26262d] font-mono-code text-xs text-[#7f7f88]">
              Declarative GitOps loop · click any stage to inspect
            </p>
          </div>
        </div>

        {/* Part 2: Commit-Log Style Selected Projects List */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-[#7f7f88]">
                Selected Engineering Work
              </span>
              <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight">
                Systems &amp; AI Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="font-mono-code text-xs sm:text-sm text-[#9d9da5] hover:text-[#fff500] transition-colors"
            >
              view full archive ({PROJECTS.length}) →
            </Link>
          </div>

          <div className="border-t border-[#26262d] divide-y divide-[#26262d]">
            {featuredProjects.map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects#${proj.slug}`}
                className="group relative grid grid-cols-1 md:grid-cols-[90px_minmax(0,1fr)_auto] items-baseline gap-2 md:gap-6 py-5 transition-colors hover:bg-[#15151a]/70 px-2 -mx-2 rounded-xl"
              >
                <span className="font-mono-code text-xs text-[#7f7f88] group-hover:text-[#fff500] transition-colors">
                  {proj.hash}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg sm:text-xl font-bold text-[#f1f1ec] group-hover:text-[#fff500] transition-colors">
                      {proj.title}
                    </h3>
                    <span className="font-mono-code text-xs text-[#7f7f88]">
                      · {proj.context}
                    </span>
                  </div>
                  <p className="mt-1 text-sm sm:text-base text-[#9d9da5]">
                    {proj.tagline}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {proj.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#26262d] bg-[#0e0e11] px-2 py-0.5 font-mono-code text-[11px] text-[#b9b9c0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="hidden md:inline-flex items-center gap-1.5 font-mono-code text-xs text-[#9d9da5] group-hover:text-[#fff500] group-hover:translate-x-1 transition-all">
                  inspect →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
