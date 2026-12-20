const variants = {
  default: "bg-background/70 text-muted-foreground border border-border/60",
  accent: "bg-accent/10 text-accent font-semibold",
};

export function Badge({ variant = "default", className = "", children, ...props }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2.5 py-0.5 font-mono text-xs font-medium ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
