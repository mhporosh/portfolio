import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { pad2 } from "../lib/format";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { buttonClass } from "./ui/button";
import { ProjectImage } from "./ProjectImage";
import { ProjectLinks } from "./ProjectLinks";

const MAX_TAGS = 4;

export function ProjectCard({ project, index }) {
  const extraTags = project.tech_stack.slice(MAX_TAGS);

  return (
    <Card as="article" data-reveal className="group flex flex-col overflow-hidden text-left hover:-translate-y-1">
      <Link to={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true">
        <ProjectImage project={project} />
      </Link>

      <div className="space-y-2 p-6 pb-3">
        <p className="font-mono text-xs font-bold text-accent">PROJECT_{pad2(index + 1)}</p>
        <h3 className="text-xl font-bold leading-snug text-primary transition-colors group-hover:text-accent">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        {project.subtitle && <p className="font-mono text-xs text-muted-foreground">{project.subtitle}</p>}
      </div>

      {project.summary && <p className="px-6 pb-4 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>}

      <div className="flex flex-wrap gap-1.5 px-6">
        {project.tech_stack.slice(0, MAX_TAGS).map((tag) => (
          <Badge key={tag} className="text-[11px]">
            {tag}
          </Badge>
        ))}
        {extraTags.length > 0 && (
          <Badge variant="accent" className="text-[11px]" title={extraTags.join(", ")}>
            +{extraTags.length}
          </Badge>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 p-6 pt-5">
        <ProjectLinks project={project} />
        <Link to={`/projects/${project.slug}`} className={buttonClass({ variant: "cyber", size: "sm", className: "ml-auto" })}>
          Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </Card>
  );
}
