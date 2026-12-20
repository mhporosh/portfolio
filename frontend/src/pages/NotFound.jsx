import { Link } from "react-router-dom";
import { Terminal } from "lucide-react";
import { buttonClass } from "../components/ui/button";

export function NotFound({ message = "This page doesn’t exist." }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center font-mono">
      <Terminal className="h-10 w-10 text-accent" />
      <h1 className="text-2xl font-bold text-primary">404</h1>
      <p className="text-sm text-muted-foreground">{message}</p>
      <Link to="/" className={buttonClass({ variant: "cyber", size: "sm" })}>
        Back home
      </Link>
    </div>
  );
}
