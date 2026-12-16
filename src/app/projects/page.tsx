import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS, PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `Projects — ${PROFILE.name}`,
  description:
    "Engineering projects across Rust (Tonic gRPC), Kubernetes GitOps (Argo CD, Helm), FastAPI, ZeroMQ, and RAG/LLM pipelines.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-8 py-12 sm:py-20">
      <div className="mb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-code text-xs text-[#9d9da5] hover:text-[#fff500] transition-colors"
        >
          ← back to journey
        </Link>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#f1f1ec]">
          Systems &amp; AI Projects
        </h1>
        <p className="mt-3 max-w-2xl text-base sm:text-lg text-[#9d9da5]">
          Production microservices, multi-tenant Kubernetes GitOps platforms, high-throughput
          data pipelines, and Retrieval-Augmented Generation engines.
        </p>
      </div>

      <div className="space-y-6">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.slug}
            id={project.slug}
            style={{ animationDelay: `${idx * 0.06}s` }}
            className="animate-fade-up scroll-mt-24 rounded-2xl border border-[#26262d] bg-[#15151a] p-6 sm:p-8 transition-colors hover:border-[#fff500]/45"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-[#fff500] px-2 py-0.5 font-mono-code text-xs font-bold text-[#0e0e11]">
                  {project.hash}
                </span>
                <span className="font-mono-code text-xs text-[#9d9da5]">
                  {project.context}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#fff500]/50 bg-[#fff500]/10 px-3 py-1 font-mono-code text-xs font-semibold text-[#fff500] hover:bg-[#fff500] hover:text-[#0e0e11] transition-colors"
                  >
                    Live ↗
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-code text-xs font-semibold text-[#f1f1ec] hover:text-[#fff500] transition-colors"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>

            <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f1f1ec]">
              {project.title}
            </h2>
            <p className="mt-1 font-medium text-[#fff500] text-sm sm:text-base">
              {project.tagline}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#d9d9d4]">
              {project.description}
            </p>

            <div className="mt-5">
              <h3 className="font-mono-code text-xs uppercase tracking-wider text-[#7f7f88]">
                Key Outcomes
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-[#d9d9d4]">
                {project.impact.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#fff500] shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#26262d] flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#26262d] bg-[#0e0e11] px-2.5 py-1 font-mono-code text-xs text-[#f1f1ec]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
