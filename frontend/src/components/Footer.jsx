import { Link } from "react-router-dom";
import { ArrowUp, Cpu, Mail, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { displayUrl } from "../lib/format";

export function Footer({ profile }) {
  return (
    <footer className="mt-20 w-full border-t border-border bg-card font-mono text-xs">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-accent/50 bg-accent/10 text-accent">
                <Terminal className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-bold tracking-wide text-primary">{profile.name}</span>
            </div>
            <p className="max-w-md leading-relaxed text-muted-foreground">
              {profile.title}
              {profile.subtitle && ` · ${profile.subtitle}`}
            </p>
            {profile.location && (
              <p className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Based in {profile.location}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-accent">Navigate</span>
            <ul className="space-y-1.5 text-muted-foreground">
              {[
                ["/", "Home"],
                ["/#about", "About"],
                ["/projects", "Projects"],
                ["/#skills", "Skills"],
                ["/#education", "Education"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="transition-colors hover:text-accent">
                    &gt; {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-accent">Connect</span>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition-colors hover:text-accent">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              {profile.github_url && (
                <li>
                  <a href={profile.github_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition-colors hover:text-accent">
                    <FaGithub className="h-3.5 w-3.5 shrink-0" />
                    {displayUrl(profile.github_url)}
                  </a>
                </li>
              )}
              {profile.linkedin_url && (
                <li>
                  <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition-colors hover:text-accent">
                    <FaLinkedin className="h-3.5 w-3.5 shrink-0" />
                    <span className="break-all">{displayUrl(profile.linkedin_url)}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-[11px] text-muted-foreground sm:flex-row">
          <p className="flex items-center gap-2">
            <Cpu className="h-3.5 w-3.5 text-accent" />
            Built with Django REST Framework, React and Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1 rounded border border-border bg-card/50 px-2 py-1 text-accent transition-colors hover:text-primary"
              title="Back to top"
            >
              TOP <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
