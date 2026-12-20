// Button styles as a class helper, so links can look like buttons without
// nesting a <button> inside an <a> (invalid HTML).

const base =
  "inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold rounded-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 select-none";

const variants = {
  accent: "bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-glow-accent font-bold",
  outline: "border border-border bg-transparent text-primary hover:bg-card hover:border-accent hover:text-accent",
  cyber: "border border-accent text-accent bg-accent/10 hover:bg-accent hover:text-accent-foreground hover:shadow-glow-accent",
  ghost: "text-muted-foreground hover:text-primary hover:bg-card/60",
};

const sizes = {
  sm: "h-8 px-3 text-[11px]",
  md: "h-10 px-4",
  lg: "h-12 px-6 text-sm",
};

export const buttonClass = ({ variant = "accent", size = "md", className = "" } = {}) =>
  `${base} ${variants[variant]} ${sizes[size]} ${className}`;
