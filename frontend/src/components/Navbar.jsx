import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FolderGit2, House, Mail, Moon, Send, Sun, Terminal } from "lucide-react";
import { buttonClass } from "./ui/button";

const links = [
  { to: "/", label: "Home", icon: House, end: true },
  { to: "/projects", label: "Projects", icon: FolderGit2 },
  { to: "/contact", label: "Contact", icon: Mail },
];

export function Navbar({ name }) {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-y-2 px-3 py-2 sm:px-6 md:h-16 md:flex-nowrap md:py-0 lg:px-8">
        <Link to="/" className="group flex items-center gap-2.5" aria-label={`${name} home`}>
          <span className="flex h-8 w-8 items-center justify-center rounded border border-accent/60 bg-accent/10 text-accent shadow-glow-subtle transition-colors group-hover:bg-accent group-hover:text-background">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono text-xs font-bold tracking-tight text-primary sm:text-sm">{name}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center justify-center gap-1 rounded-full border border-border/70 bg-card/60 px-1 py-1.5 font-mono text-[11px] md:order-none md:w-auto md:gap-1.5 md:px-2"
        >
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${
                  isActive
                    ? "bg-accent/10 font-semibold text-accent"
                    : "text-muted-foreground hover:bg-card/80 hover:text-primary"
                }`
              }
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsDark((dark) => !dark)}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link to="/contact" className={buttonClass({ variant: "cyber", size: "sm", className: "hidden sm:inline-flex" })}>
            <Send className="h-3 w-3" />
            Let’s Talk
          </Link>
        </div>
      </div>
    </header>
  );
}
