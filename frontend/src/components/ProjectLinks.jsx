import { BrainCircuit, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const linkClass = "inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-accent";

/** Source / Model / Demo links; only the ones the project has. */
export function ProjectLinks({ project, className = "" }) {
  const links = [
    project.github_url && { href: project.github_url, label: "Source", icon: FaGithub },
    project.model_url && { href: project.model_url, label: "Model", icon: BrainCircuit },
    project.live_url && { href: project.live_url, label: "Live Demo", icon: ExternalLink },
  ].filter(Boolean);

  if (!links.length) return null;

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs ${className}`}>
      {links.map(({ href, label, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className={linkClass}>
          <Icon className="h-3.5 w-3.5" />
          {label}
        </a>
      ))}
    </div>
  );
}
