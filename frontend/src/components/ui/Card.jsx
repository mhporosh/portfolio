export function Card({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag
      className={`relative rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:border-accent/40 hover:shadow-md ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
