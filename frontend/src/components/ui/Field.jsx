const control =
  "w-full rounded-md border border-input bg-card/60 px-3 py-2 font-mono text-sm text-primary placeholder:text-muted-foreground/60 transition-colors focus-visible:border-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent disabled:opacity-50 aria-[invalid=true]:border-rose-500";

/** Labelled input or textarea with an optional error message. */
export function Field({ id, label, icon: Icon, error, multiline = false, ...props }) {
  const Control = multiline ? "textarea" : "input";
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
        {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5 text-accent" />}
        {label}
        {props.required && <span className="text-accent">*</span>}
      </label>
      <Control
        id={id}
        className={`${control} ${multiline ? "min-h-[120px]" : "h-10"}`}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}
