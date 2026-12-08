"use client";

import { useState } from "react";
import { PROFILE, SKILL_GROUPS } from "@/data/profile";

export function StackSection() {
  const [selectedTag, setSelectedTag] = useState<string>("all");

  const visibleGroups =
    selectedTag === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.tag === selectedTag);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="border-b border-[#26262d] py-16 sm:py-24 px-4 sm:px-8 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[#7f7f88]">
              Technical Capabilities
            </span>
            <h2
              id="stack-heading"
              className="mt-1 text-3xl sm:text-5xl font-extrabold tracking-tight"
            >
              Stack &amp; Tooling
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter stack categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {[
              { id: "all", label: "All" },
              ...SKILL_GROUPS.map((g) => ({ id: g.tag, label: g.category })),
            ].map((tab) => {
              const active = selectedTag === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedTag(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 font-mono-code text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#fff500] text-[#0e0e11]"
                      : "border border-[#26262d] bg-[#15151a] text-[#9d9da5] hover:border-[#f1f1ec]/40 hover:text-[#f1f1ec]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGroups.map((group, gi) => (
            <div
              key={group.category}
              style={{ animationDelay: `${gi * 0.06}s` }}
              className="animate-fade-up rounded-2xl border border-[#26262d] bg-[#15151a] p-6 transition-colors hover:border-[#fff500]/40"
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#26262d]">
                <h3 className="text-lg font-bold text-[#f1f1ec]">
                  {group.category}
                </h3>
                <span className="rounded bg-[#0e0e11] px-2 py-0.5 font-mono-code text-[11px] text-[#fff500] border border-[#26262d]">
                  {group.tag}
                </span>
              </div>

              <ul className="mt-4 space-y-3.5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <span className="font-mono-code text-sm font-bold text-[#f1f1ec] group-hover:text-[#fff500] transition-colors shrink-0">
                      {item.name}
                    </span>
                    <span className="text-xs sm:text-sm text-[#9d9da5] sm:text-right">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education Strip */}
        <div className="mt-8 rounded-2xl border border-[#26262d] bg-[#121217] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#7f7f88]">
              Education
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#f1f1ec] mt-0.5">
              {PROFILE.education.institution}
            </h3>
            <p className="text-sm text-[#9d9da5]">{PROFILE.education.degree}</p>
          </div>
          <div className="font-mono-code text-xs text-[#9d9da5] sm:text-right">
            <div className="text-[#f1f1ec]">{PROFILE.education.period}</div>
            <div>{PROFILE.education.location}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
