import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BrainCircuit, Code2, ExternalLink, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { usePortfolio } from "../context/PortfolioContext";
import { pad2 } from "../lib/format";
import { ProjectImage } from "../components/ProjectImage";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { buttonClass } from "../components/ui/button";
import { NotFound } from "./NotFound";

export function ProjectDetail() {
  const { slug } = useParams();
  const { data } = usePortfolio();
  const index = data.projects.findIndex((project) => project.slug === slug);
  const project = data.projects[index];

  if (!project) return <NotFound message="That project doesn’t exist or isn’t published." />;

  const links = [
    project.github_url && { href: project.github_url, label: "Source code", icon: FaGithub, variant: "outline" },
    project.model_url && { href: project.model_url, label: "Model", icon: BrainCircuit, variant: "outline" },
    project.live_url && { href: project.live_url, label: "Live demo", icon: ExternalLink, variant: "accent" },
  ].filter(Boolean);

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-2 rounded border border-border bg-card/60 px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          cd ../projects
        </Link>

        <header className="mb-8 space-y-3">
          <p className="font-mono text-xs font-bold text-accent">PROJECT_{pad2(index + 1)}</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">{project.title}</h1>
          {project.subtitle && <p className="font-mono text-sm text-muted-foreground">{project.subtitle}</p>}
        </header>

        {project.image && (
          <Card className="mb-8 overflow-hidden">
            <ProjectImage project={project} className="border-b-0" />
          </Card>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {project.summary && <p className="text-base leading-relaxed text-muted-foreground">{project.summary}</p>}
            {project.highlights.length > 0 && (
              <section>
                <h2 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  <Code2 className="h-4 w-4" />
                  What I built
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            {project.tech_stack.length > 0 && (
              <Card className="p-5">
                <h2 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  <Layers className="h-4 w-4" />
                  Tech stack
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech_stack.map((tag) => (
                    <Badge key={tag} className="text-[11px]">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}
            {links.length > 0 && (
              <div className="flex flex-col gap-3">
                {links.map(({ href, label, icon: Icon, variant }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className={buttonClass({ variant, className: "w-full" })}>
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
