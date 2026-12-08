"use client";

import { useEffect, useState } from "react";
import { CAREER_COMMITS, LINKS, PROFILE } from "@/data/profile";
import { DotFieldCanvas } from "./DotFieldCanvas";

interface NodeCoord {
  x: number;
  y: number;
  lane: 0 | 1;
}

// Coordinates for the 6 career commits across main (lane 0) and feature/lead branches (lane 1)
const NODE_COORDS: NodeCoord[] = [
  { x: 64, y: 54, lane: 0 }, // 0: B.Tech (main)
  { x: 64, y: 128, lane: 0 }, // 1: Bizdata Inc (main)
  { x: 162, y: 196, lane: 1 }, // 2: Notebook LLM (feat/ai-rag)
  { x: 162, y: 266, lane: 1 }, // 3: Self-Consistency (feat/ai-rag)
  { x: 64, y: 336, lane: 0 }, // 4: Staffinity SaaS (main)
  { x: 162, y: 406, lane: 1 }, // 5: WeStack Lead (lead/gitops)
];

export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState<number>(5);
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0, 1, 2, 3, 4, 5]));
  const [graphReady, setGraphReady] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setGraphReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const selectCommit = (idx: number, emitBigRipple = false) => {
    const clamped = Math.max(0, Math.min(CAREER_COMMITS.length - 1, idx));
    setActiveIdx(clamped);
    setVisited((prev) => new Set(prev).add(clamped));
    if (emitBigRipple) {
      window.dispatchEvent(new CustomEvent("dotfield:ripple", { detail: { big: true } }));
    }
  };

  const active = CAREER_COMMITS[activeIdx];

  return (
    <section
      id="journey"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-[#26262d]"
    >
      <DotFieldCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
        {/* Hero Intro */}
        <div className="max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2c2c34] bg-[#15151a]/90 px-3.5 py-1.5 font-mono-code text-xs text-[#f1f1ec]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fff500] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fff500]" />
              </span>
              Staffinity Technologies GmbH · Bengaluru
            </span>
            <span className="animate-stamp inline-block rounded-lg bg-[#fff500] px-3 py-1 font-mono-code text-xs font-bold text-[#0e0e11] shadow-[0_8px_24px_rgba(255,245,0,0.2)]">
              5 yrs experience
            </span>
          </div>

          <h1
            id="hero-title"
            className="animate-fade-up text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.04] text-[#f1f1ec]"
          >
            {PROFILE.headline}
          </h1>

          <p
            className="animate-fade-up mt-5 text-base sm:text-xl leading-relaxed text-[#b9b9c0] max-w-2xl"
            style={{ animationDelay: "0.08s" }}
          >
            I&apos;m <strong className="font-semibold text-[#f1f1ec]">{PROFILE.name}</strong>. I design scalable microservices in{" "}
            <span className="text-[#f1f1ec]">Python</span> and{" "}
            <span className="text-[#fff500] font-semibold">Rust</span>, automate multi-tenant Kubernetes with{" "}
            <span className="text-[#f1f1ec]">Argo CD</span>, and ship RAG &amp; LLM reasoning engines.
          </p>

          <div
            className="animate-fade-up mt-7 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.16s" }}
          >
            <a
              href="#commit-explorer"
              className="inline-flex items-center gap-2 rounded-full bg-[#fff500] px-5 py-2.5 text-sm font-bold text-[#0e0e11] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Inspect git log</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>

            <button
              type="button"
              onClick={() => {
                selectCommit(5);
                document.getElementById("commit-explorer")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 rounded-full border border-[#26262d] bg-[#15151a]/90 px-4 py-2 text-left transition-colors hover:border-[#fff500] cursor-pointer max-w-full sm:max-w-md"
            >
              <span className="row-span-2 relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fff500] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#fff500]" />
              </span>
              <span className="text-xs font-bold text-[#f1f1ec] flex items-center gap-1.5">
                WeStack · GitOps
                <span className="font-mono-code font-normal text-[11px] text-[#7f7f88]">
                  · Staffinity
                </span>
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="row-span-2 w-4 h-4 text-[#fff500] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <span className="text-xs text-[#9d9da5] truncate">
                Rust gRPC + Keycloak JWT + OPA + Argo CD
              </span>
            </button>

            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="dm-pill inline-flex items-center gap-2 rounded-full border border-[#2c2c34] bg-[#15151a]/70 px-4 py-2.5 font-mono-code text-xs font-medium text-[#9d9da5]"
            >
              GitHub ↗
            </a>

            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="dm-pill inline-flex items-center gap-2 rounded-full border border-[#2c2c34] bg-[#15151a]/70 px-4 py-2.5 font-mono-code text-xs font-medium text-[#9d9da5]"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Interactive Git Commit Graph Explorer */}
        <div
          id="commit-explorer"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              selectCommit(activeIdx - 1, true);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              selectCommit(activeIdx + 1, true);
            }
          }}
          className="mt-12 sm:mt-16 scroll-mt-24 focus:outline-none"
        >
          {/* Animated Terminal Status Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#26262d] bg-[#121217]/95 px-4 py-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-2.5 font-mono-code text-xs sm:text-sm overflow-x-auto">
              <span className="font-bold text-[#fff500] shrink-0">$</span>
              <span key={active.hash} className="text-[#f1f1ec] animate-fade-up">
                git show <span className="text-[#fff500]">{active.hash}</span> --stat
              </span>
              <span className="hidden sm:inline text-[#7f7f88]">
                # {active.branch} · {active.period}
              </span>
              <span className="inline-block h-4 w-2 bg-[#fff500] animate-caret shrink-0" />
            </div>

            <div className="flex items-center gap-1.5 font-mono-code text-xs text-[#7f7f88]">
              <span>click any commit</span>
              <span className="text-[#3a3a42]">·</span>
              <span>
                {String(activeIdx + 1).padStart(2, "0")}/
                {String(CAREER_COMMITS.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Animated SVG Commit Graph */}
            <div className="lg:col-span-5 rounded-2xl border border-[#26262d] bg-[#15151a]/95 dot-grid p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2 border-b border-[#26262d]/80">
                <span className="font-mono-code text-xs font-semibold text-[#9d9da5]">
                  git log --graph --all
                </span>
                <div className="flex items-center gap-3 font-mono-code text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#f1f1ec]">
                    <span className="h-2 w-2 rounded-full bg-[#f1f1ec]" />
                    main
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#9d9da5]">
                    <span className="h-2 w-2 rounded-full bg-[#8f8f99]" />
                    feat/ai-rag
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#fff500]">
                    <span className="h-2 w-2 rounded-full bg-[#fff500]" />
                    lead/gitops
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 400 456"
                role="img"
                aria-label="Interactive git commit graph of Ankur Kumar Pathak's career and engineering projects"
                className="w-full h-auto my-2 select-none"
              >
                {/* Main spine line */}
                <path
                  d="M 64 54 L 64 336"
                  fill="none"
                  stroke="#f1f1ec"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="300"
                  strokeDashoffset={graphReady ? 0 : 300}
                  style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(0.2, 0.8, 0.2, 1)" }}
                />

                {/* feat/ai-rag branch curve from Bizdata (node 1) -> Notebook LLM (2) -> Self-Consistency (3) -> merges to Staffinity (4) */}
                <path
                  d="M 64 128 C 64 168, 162 156, 162 196 L 162 266 C 162 306, 64 296, 64 336"
                  fill="none"
                  stroke="#7f7f88"
                  strokeWidth="2.5"
                  strokeDasharray="360"
                  strokeDashoffset={graphReady ? 0 : 360}
                  style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.15s" }}
                />

                {/* lead/gitops branch curve from Staffinity (node 4) -> WeStack Lead (5) */}
                <path
                  d="M 64 336 C 64 378, 162 364, 162 406"
                  fill="none"
                  stroke="#fff500"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="180"
                  strokeDashoffset={graphReady ? 0 : 180}
                  style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s" }}
                />

                {CAREER_COMMITS.map((c, idx) => {
                  const { x, y } = NODE_COORDS[idx];
                  const isActive = idx === activeIdx;
                  const isLead = c.branch === "lead/gitops";
                  const isAi = c.branch === "feat/ai-rag";
                  const isVisited = visited.has(idx);

                  const strokeColor = isLead
                    ? "#fff500"
                    : isAi
                    ? "#9d9da5"
                    : "#f1f1ec";

                  const fillColor = isActive
                    ? isLead
                      ? "#fff500"
                      : "#fff500"
                    : isVisited
                    ? "#15151a"
                    : "#0e0e11";

                  const labelX = x + 22;

                  return (
                    <g
                      key={c.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${c.shortLabel}: ${c.title}`}
                      aria-pressed={isActive}
                      onClick={() => selectCommit(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectCommit(idx);
                        }
                      }}
                      className="cursor-pointer group focus:outline-none"
                    >
                      {/* Wide invisible hit target */}
                      <rect
                        x={x - 20}
                        y={y - 26}
                        width={330}
                        height={52}
                        rx={10}
                        fill="transparent"
                      />

                      {/* Active subtle row highlight */}
                      {isActive && (
                        <rect
                          x={x - 16}
                          y={y - 22}
                          width={326 - (x - 64)}
                          height={44}
                          rx={10}
                          fill="#1c1c24"
                          stroke="#fff500"
                          strokeOpacity="0.4"
                        />
                      )}

                      {/* Pulse ring on active node */}
                      {isActive && (
                        <circle
                          cx={x}
                          cy={y}
                          r={14}
                          fill="none"
                          stroke="#fff500"
                          strokeWidth="2"
                          className="node-pulse"
                        />
                      )}

                      {/* Commit Node Circle */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 9 : 7.5}
                        fill={fillColor}
                        stroke={isActive ? "#fff500" : strokeColor}
                        strokeWidth={isActive ? 3.5 : 2.5}
                        className="transition-all duration-200 group-hover:stroke-[#fff500]"
                      />

                      {/* Commit hash + label */}
                      <text
                        x={labelX}
                        y={y - 3}
                        className="font-mono-code text-[11px]"
                        fill={isActive ? "#fff500" : "#7f7f88"}
                      >
                        {c.hash} · {c.branch}
                      </text>
                      <text
                        x={labelX}
                        y={y + 15}
                        className="text-[14px] font-bold transition-colors"
                        fill={isActive ? "#fff500" : "#f1f1ec"}
                      >
                        {c.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Quick chapter ruler dots */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#26262d]/80">
                <span className="font-mono-code text-[11px] text-[#7f7f88]">
                  timeline
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label="Jump to commit">
                  {CAREER_COMMITS.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => selectCommit(idx)}
                      aria-label={`Jump to ${c.shortLabel}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIdx
                          ? "w-7 bg-[#fff500]"
                          : "w-2 bg-[#3a3a42] hover:bg-[#9d9da5]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Scanline Animated Commit Detail Card */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#26262d] bg-[#15151a] p-6 sm:p-8 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75)] flex flex-col justify-between">
              {/* Scanline sweeps across every time commit switches */}
              <div key={`scan-${active.id}`} className="scanline" aria-hidden="true" />

              <div key={`body-${active.id}`} className="animate-fade-up">
                {/* Top Row: Branch Badge + Nav Buttons */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-block rounded px-2 py-0.5 font-mono-code text-xs font-bold ${
                        active.branch === "lead/gitops"
                          ? "bg-[#fff500] text-[#0e0e11]"
                          : active.branch === "feat/ai-rag"
                          ? "bg-[#26262d] text-[#f1f1ec]"
                          : "bg-[#f1f1ec] text-[#0e0e11]"
                      }`}
                    >
                      {active.branch}
                    </span>
                    <span className="font-mono-code text-xs text-[#9d9da5]">
                      {active.hash} · {active.period}
                    </span>
                  </div>

                  {/* Card Prev/Next Controls */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => selectCommit(activeIdx - 1)}
                      disabled={activeIdx === 0}
                      aria-label="Previous commit"
                      className="grid h-8 w-8 place-items-center rounded-full border border-[#26262d] text-[#f1f1ec] transition-colors hover:border-[#fff500] hover:text-[#fff500] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => selectCommit(activeIdx + 1)}
                      disabled={activeIdx === CAREER_COMMITS.length - 1}
                      aria-label="Next commit"
                      className="grid h-8 w-8 place-items-center rounded-full border border-[#26262d] text-[#f1f1ec] transition-colors hover:border-[#fff500] hover:text-[#fff500] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </div>

                <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f1f1ec]">
                  {active.title}
                </h2>
                <p className="mt-1 font-mono-code text-xs sm:text-sm text-[#9d9da5]">
                  {active.org} · {active.location}
                </p>

                <p className="mt-4 text-base leading-relaxed text-[#d9d9d4]">
                  {active.summary}
                </p>

                {/* Key Metrics Grid */}
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {active.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#26262d] bg-[#0e0e11]/70 px-3.5 py-2.5"
                    >
                      <div className="font-mono-code text-lg sm:text-xl font-bold text-[#fff500]">
                        {m.value}
                      </div>
                      <div className="text-xs text-[#9d9da5]">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <h3 className="mt-5 text-xs font-mono-code uppercase tracking-wider text-[#7f7f88]">
                  Commit diff
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-[#d9d9d4]">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#fff500] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Tags */}
              <div className="mt-6 pt-4 border-t border-[#26262d] flex flex-wrap gap-1.5">
                {active.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#26262d] bg-[#0e0e11] px-2.5 py-1 font-mono-code text-xs text-[#f1f1ec]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
