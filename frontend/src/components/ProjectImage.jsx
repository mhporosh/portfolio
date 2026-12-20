import { useState } from "react";
import { Terminal } from "lucide-react";

export function ProjectImage({ project, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    return (
      <div
        className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-background via-card to-accent/10 p-6 ${className}`}
      >
        <div className="hero-dot-grid absolute inset-0 opacity-20" />
        <div className="relative max-w-md text-center font-mono">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded border border-accent/40 bg-accent/10">
            <Terminal className="h-6 w-6 text-accent" />
          </div>
          {project.subtitle && (
            <p className="line-clamp-2 text-[10px] uppercase tracking-[0.2em] text-accent">{project.subtitle}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.image_alt || project.title}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`block aspect-[16/9] w-full border-b border-border object-cover ${className}`}
    />
  );
}
