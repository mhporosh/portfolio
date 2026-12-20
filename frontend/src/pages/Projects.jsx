import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Filter, Search, Terminal } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { ProjectCard } from "../components/ProjectCard";
import { buttonClass } from "../components/ui/button";

const ALL = "ALL";

export function Projects() {
  const { data } = usePortfolio();
  const { projects, profile } = data;
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState(ALL);

  const tags = useMemo(() => [ALL, ...new Set(projects.flatMap((project) => project.tech_stack))], [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTag = tag === ALL || project.tech_stack.includes(tag);
      const haystack = [project.title, project.subtitle, project.summary, ...project.highlights, ...project.tech_stack]
        .join(" ")
        .toLowerCase();
      return matchesTag && haystack.includes(q);
    });
  }, [projects, query, tag]);

  const reset = () => {
    setQuery("");
    setTag(ALL);
  };

  return (
    <div className="min-h-[80vh] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 rounded border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          cd ~
        </Link>

        <header className="mb-10 space-y-4">
          <p className="flex items-center gap-2 font-mono text-xs text-accent">
            <Terminal className="h-4 w-4" />
            PROJECTS · {profile.name}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-5xl">Projects</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Academic and personal projects: Django REST APIs, full-stack React apps and deep learning.
          </p>
        </header>

        <div className="mb-10 space-y-4 rounded-lg border border-border bg-card/70 p-4 backdrop-blur-md sm:p-6">
          <div className="flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search projects</span>
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects or technologies (e.g. Django, React, TensorFlow)…"
                className="h-10 w-full rounded-md border border-input bg-card/60 py-2 pl-10 pr-3 font-mono text-sm text-primary placeholder:text-muted-foreground/60 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              />
            </label>
            <p className="flex shrink-0 items-center gap-2 rounded border border-border bg-background px-3 py-2 font-mono text-xs text-muted-foreground">
              <span className="font-bold text-accent">{filtered.length}</span> of {projects.length} projects
            </p>
          </div>

          <div className="border-t border-border/60 pt-3">
            <p className="mb-2 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <Filter className="h-3.5 w-3.5 text-accent" />
              Filter by technology:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {tags.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={tag === item}
                  onClick={() => setTag(item)}
                  className={`rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                    tag === item
                      ? "bg-accent font-bold text-accent-foreground shadow-glow-subtle"
                      : "border border-border bg-background text-muted-foreground hover:border-accent/60 hover:text-primary"
                  }`}
                >
                  {item === ALL ? "* All" : item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} />
            ))}
          </div>
        ) : (
          <div className="space-y-3 rounded-lg border border-dashed border-border bg-card/30 py-20 text-center font-mono">
            <Terminal className="mx-auto h-8 w-8 text-muted-foreground" />
            <h2 className="text-base font-semibold text-primary">No matching projects</h2>
            <p className="text-xs text-muted-foreground">Nothing matches “{query || tag}”.</p>
            <button type="button" onClick={reset} className={buttonClass({ variant: "outline", size: "sm", className: "mt-2" })}>
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
