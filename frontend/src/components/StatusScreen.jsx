import { AlertTriangle, RotateCw } from "lucide-react";
import { buttonClass } from "./ui/button";

export function LoadingScreen() {
  return (
    <div role="status" className="flex min-h-screen flex-col items-center justify-center gap-6 font-mono">
      <svg className="h-12 w-12 text-accent" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M24 18 10 32l14 14" />
        <path d="M37 14 27 50" className="opacity-50" />
        <path d="M40 18l14 14-14 14" />
      </svg>
      <div className="h-0.5 w-32 overflow-hidden rounded-full bg-border">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-accent" />
      </div>
      <span className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Loading portfolio</span>
    </div>
  );
}

export function ErrorScreen({ message, onRetry }) {
  return (
    <div role="alert" className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <AlertTriangle className="h-10 w-10 text-amber-500" />
      <h1 className="text-xl font-bold text-primary">The portfolio couldn’t load</h1>
      <p className="max-w-md text-sm text-muted-foreground">{message}</p>
      <button type="button" onClick={onRetry} className={buttonClass({ variant: "cyber" })}>
        <RotateCw className="h-4 w-4" />
        Try again
      </button>
    </div>
  );
}
