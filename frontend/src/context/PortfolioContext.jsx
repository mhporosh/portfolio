import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getPortfolio } from "../lib/api";

const PortfolioContext = createContext(null);

const RETRY_WINDOW_MS = 90_000;

function wait(ms, signal) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      resolve();
    }, { once: true });
  });
}

export function PortfolioProvider({ children }) {
  const [state, setState] = useState({ status: "loading", data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setState((current) => ({ ...current, status: "loading", error: null }));

    // A sleeping API host can drop or 5xx requests while it boots, so keep
    // retrying quietly behind the loading screen before showing an error.
    async function load() {
      const deadline = Date.now() + RETRY_WINDOW_MS;
      for (let delay = 2000; ; delay = Math.min(delay * 1.5, 8000)) {
        try {
          const data = await getPortfolio(signal);
          if (!signal.aborted) setState({ status: "ready", data, error: null });
          return;
        } catch (error) {
          if (signal.aborted) return;
          const retryable = !error.status || error.status >= 500;
          if (!retryable || Date.now() + delay > deadline) {
            setState({ status: "error", data: null, error });
            return;
          }
          await wait(delay, signal);
          if (signal.aborted) return;
        }
      }
    }

    load();
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return <PortfolioContext.Provider value={{ ...state, retry }}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error("usePortfolio must be used inside <PortfolioProvider>");
  return context;
}
