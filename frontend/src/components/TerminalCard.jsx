import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { API_BASE } from "../lib/api";

export function TerminalCard({ profile, skills, projects }) {
  const [tab, setTab] = useState("profile");
  const [copied, setCopied] = useState(false);
  const user = profile.github_url ? profile.github_url.split("/").filter(Boolean).pop() : "dev";
  const apiOrigin = API_BASE || window.location.origin;

  const tabs = {
    profile: {
      label: "profile.json",
      command: "cat profile.json",
      output: JSON.stringify(
        {
          name: profile.name,
          role: [profile.title, profile.subtitle].filter(Boolean).join(" · "),
          location: profile.location,
          stack: skills.map((skill) => skill.name),
          open_to_work: profile.open_to_work,
        },
        null,
        2,
      ),
    },
    api: {
      label: "api.sh",
      command: `curl -s ${apiOrigin}/api/projects/ | jq '.[].title'`,
      output: projects.map((project) => JSON.stringify(project.title)).join("\n"),
    },
  };
  const active = tabs[tab];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tab === "api" ? active.command : active.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  return (
    <div className="terminal-border w-full overflow-hidden rounded-lg font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-y-2 rounded-t-lg border-b border-border bg-background/95 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-3 flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            <Terminal className="h-3.5 w-3.5 text-accent" />
            portfolio terminal
          </span>
        </div>
        <div className="flex w-full items-center justify-end gap-2 sm:w-auto">
          {Object.entries(tabs).map(([key, { label }]) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              className={`rounded px-2 py-0.5 text-[11px] transition-colors ${
                tab === key ? "bg-accent/20 font-semibold text-accent" : "text-slate-600 hover:text-primary dark:text-slate-400"
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={copy}
            className="ml-1 rounded p-1 text-slate-600 transition-colors hover:text-accent dark:text-slate-400"
            aria-label="Copy terminal snippet"
            title="Copy"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      <div className="terminal-scroll overflow-x-auto rounded-b-lg bg-white p-4 text-left leading-relaxed dark:bg-[#0b0f19] sm:p-5">
        <div className="mb-3 flex items-center gap-2 whitespace-nowrap border-b border-slate-300 pb-2 text-[11px] text-slate-600 dark:border-slate-700/60 dark:text-slate-400">
          <span className="text-emerald-500">{user}@portfolio</span>
          <span>:</span>
          <span className="text-accent">~</span>
          <span className="text-slate-700 dark:text-slate-200">$</span>
          <span className="font-medium text-slate-700 dark:text-slate-200">{active.command}</span>
        </div>
        <pre className="text-[11.5px] text-slate-800 dark:text-slate-200 sm:text-xs">
          <code>{active.output}</code>
        </pre>
      </div>
    </div>
  );
}
