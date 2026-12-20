import { useEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";
import { useScrollReveal } from "./lib/useScrollReveal";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { ErrorScreen, LoadingScreen } from "./components/StatusScreen";
import { Contact } from "./pages/Contact";
import { Homepage } from "./pages/Homepage";
import { NotFound } from "./pages/NotFound";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Projects } from "./pages/Projects";

/** Scroll to the top on page change, or to #section when the URL has a hash. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() =>
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: "start" }),
      );
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0 });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function Layout() {
  const { status, data, error, retry } = usePortfolio();
  const { pathname } = useLocation();
  const mainRef = useRef(null);

  useScrollReveal(mainRef, [pathname, status]);

  useEffect(() => {
    const profile = data?.profile;
    if (profile) document.title = `${profile.name} — ${profile.title}`;
  }, [data]);

  if (status === "loading") return <LoadingScreen />;
  if (status === "error") return <ErrorScreen message={error.message} onRetry={retry} />;
  if (!data.profile) {
    return (
      <ErrorScreen
        message="No profile yet. Add one in the Django admin (or run `python manage.py seed_portfolio`)."
        onRetry={retry}
      />
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background font-sans text-foreground selection:bg-accent selection:text-background">
      <ScrollManager />
      <Navbar name={data.profile.name} />
      <main key={pathname} ref={mainRef} className="route-enter flex-1">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer profile={data.profile} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioProvider>
        <Layout />
      </PortfolioProvider>
    </BrowserRouter>
  );
}
