import Link from "next/link";
import { DotFieldCanvas } from "@/components/DotFieldCanvas";

const BRANCHES = [
  {
    name: "journey",
    href: "/",
    what: "Interactive git log of career & engineering milestones",
  },
  {
    name: "projects",
    href: "/projects",
    what: "WeStack GitOps, FastAPI SaaS, ZeroMQ & RAG projects",
  },
  {
    name: "stack",
    href: "/#stack",
    what: "Rust, Python, Kubernetes, Argo CD, PostgreSQL & Security",
  },
  {
    name: "contact",
    href: "/#contact",
    what: "Send a message or connect directly",
  },
];

export default function NotFound() {
  return (
    <section className="relative min-h-[75vh] flex items-center justify-center px-4 sm:px-8 py-16 overflow-hidden">
      <DotFieldCanvas />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl border border-[#26262d] bg-[#15151a]/95 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-2 pb-4 border-b border-[#26262d]">
          <span className="h-3 w-3 rounded-full bg-[#ff6b6b]" />
          <span className="h-3 w-3 rounded-full bg-[#3a3a42]" />
          <span className="h-3 w-3 rounded-full bg-[#fff500]" />
          <span className="ml-2 font-mono-code text-xs text-[#7f7f88]">
            ankur@westack: ~ (404)
          </span>
        </div>

        <div className="mt-6 font-mono-code text-sm space-y-2">
          <div className="text-[#f1f1ec]">
            <span className="text-[#fff500] font-bold">$</span> git checkout requested-route
          </div>
          <div className="text-[#9d9da5]">
            error: pathspec did not match any known branch or commit.
          </div>
          <div className="pt-2 text-[#f1f1ec]">
            <span className="text-[#fff500] font-bold">$</span> git branch -a
          </div>
        </div>

        <ul className="mt-4 divide-y divide-[#26262d] border-y border-[#26262d]">
          {BRANCHES.map((b) => (
            <li key={b.name}>
              <Link
                href={b.href}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 transition-colors hover:text-[#fff500]"
              >
                <span className="font-mono-code text-sm font-bold text-[#fff500]">
                  * {b.name}
                </span>
                <span className="text-xs sm:text-sm text-[#9d9da5] group-hover:text-[#f1f1ec]">
                  {b.what} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
