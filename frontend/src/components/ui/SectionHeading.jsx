import { Badge } from "./Badge";

export function SectionHeading({ eyebrow, title, children, align = "center" }) {
  const centered = align === "center";
  return (
    <div className={`mb-12 space-y-3 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <Badge variant="accent" className="px-3 py-1 uppercase tracking-wider">
        {eyebrow}
      </Badge>
      <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">{title}</h2>
      {children && <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>}
    </div>
  );
}
