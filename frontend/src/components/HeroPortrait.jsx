import { useState } from "react";
import { Code2, UserRound } from "lucide-react";
import { iconFor } from "../lib/icons";

export function HeroPortrait({ name, photo, badges }) {
  const [showBadges, setShowBadges] = useState(false);
  const fileName = `${name.split(" ").pop().toLowerCase()}.py`;

  return (
    <div className="group relative order-1 mx-auto w-full max-w-[460px] px-3 pb-12 pt-3 sm:px-8 lg:order-2 lg:col-span-5 lg:px-0">
      <div className="hero-portrait-glow absolute inset-x-8 top-10 aspect-[4/5] rounded-[2rem]" />

      <button
        type="button"
        onClick={() => setShowBadges((visible) => !visible)}
        aria-label="Show or hide core skills"
        className="relative z-10 block w-full overflow-hidden rounded-xl border border-accent/50 bg-white text-left shadow-2xl shadow-cyan-950/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:bg-[#0b0f19]"
      >
        <div className="flex h-11 items-center gap-3 border-b border-slate-200 bg-slate-100 px-4 font-mono text-[11px] dark:border-white/10 dark:bg-[#151d2a]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
          </div>
          <span className="ml-2 flex h-full items-center border-b border-accent px-3 text-slate-700 dark:text-slate-200">
            <Code2 className="mr-2 h-3.5 w-3.5 text-accent" />
            {fileName}
          </span>
          <span className="ml-auto text-slate-500 dark:text-slate-400">PY</span>
        </div>

        <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-800">
          {photo ? (
            <img src={photo} alt={`Portrait of ${name}`} className="h-full w-full object-cover object-[center_25%]" />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-500">
              <UserRound className="h-24 w-24" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08121b]/70 via-transparent to-cyan-950/10" />
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-100 px-4 py-2 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-[#111925] dark:text-slate-300">
          <span>{name}</span>
          <span className="text-accent">Ln 01, Col 01</span>
        </div>
      </button>

      {badges.map((skill, i) => {
        const Icon = iconFor(skill.icon);
        return (
          <div
            key={skill.name}
            aria-hidden="true"
            className={`hero-badge-${i} pointer-events-none absolute z-20 flex items-center gap-2 rounded-lg border border-white/15 bg-slate-950/75 px-3 py-2 font-mono text-[11px] font-medium text-slate-100 shadow-lg shadow-black/20 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 ${
              showBadges ? "opacity-100" : "opacity-0"
            }`}
          >
            <Icon className="h-3.5 w-3.5 text-accent" />
            {skill.name}
          </div>
        );
      })}
    </div>
  );
}
