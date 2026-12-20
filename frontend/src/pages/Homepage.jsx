import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  FileDown,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Server,
  Sparkles,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { countSkills, highlightedSkills, pad2 } from "../lib/format";
import { iconFor } from "../lib/icons";
import { ContactSection } from "../components/ContactSection";
import { HeroPortrait } from "../components/HeroPortrait";
import { ProjectCard } from "../components/ProjectCard";
import { TerminalCard } from "../components/TerminalCard";
import { TypewriterText } from "../components/TypewriterText";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { SectionHeading } from "../components/ui/SectionHeading";
import { buttonClass } from "../components/ui/button";

function Hero({ profile, skillCategories, projects }) {
  const badges = highlightedSkills(skillCategories);
  const stats = [
    [pad2(projects.length), "Projects"],
    [pad2(projects.filter((p) => p.live_url).length), "Live demos"],
    [`${countSkills(skillCategories)}+`, "Technologies"],
  ];

  return (
    <section className="relative z-10 pb-20 pt-12 sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <HeroPortrait name={profile.name} photo={profile.photo} badges={badges} />

          <div className="order-2 space-y-6 lg:order-1 lg:col-span-7">
            <p className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {profile.title}
              {profile.subtitle && ` · ${profile.subtitle}`}
            </p>

            {profile.open_to_work && profile.availability_text && (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                {profile.availability_text}
              </div>
            )}

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Hi, I’m {profile.name}.
              {profile.typewriter_phrases.length > 0 && (
                <span className="mt-2 block bg-gradient-to-r from-accent via-cyan-300 to-primary bg-clip-text text-transparent">
                  I build <TypewriterText phrases={profile.typewriter_phrases} />
                </span>
              )}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.hero_intro}</p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link to="/projects" className={buttonClass({ size: "lg", className: "shadow-glow-accent hover:-translate-y-0.5" })}>
                <Layers className="h-4 w-4" />
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className={buttonClass({ variant: "outline", size: "lg", className: "hover:-translate-y-0.5" })}>
                <Mail className="h-4 w-4 text-accent" />
                Contact Me
              </Link>
              {profile.resume && (
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 font-mono text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  <FileDown className="h-4 w-4" />
                  Download CV
                </a>
              )}
            </div>

            <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border/70 pt-5 font-mono">
              {stats.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</dt>
                  <dd className="text-lg font-bold text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="order-3 lg:col-span-12">
            <TerminalCard profile={profile} skills={badges} projects={projects} />
          </div>
        </div>
      </div>
    </section>
  );
}

function About({ profile, education }) {
  const degree = education[0];
  const facts = [
    profile.location && { icon: MapPin, label: "Based in", value: profile.location },
    degree && { icon: GraduationCap, label: "Education", value: `${degree.degree}, ${degree.institution}` },
    { icon: Server, label: "Focus", value: profile.subtitle || profile.title },
  ].filter(Boolean);

  return (
    <section id="about" data-reveal className="relative z-10 scroll-mt-20 border-t border-border py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow="About" title="About Me" align="left" />
          <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">{profile.about}</p>
        </div>
        <Card className="space-y-4 self-center p-6 lg:col-span-5">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-accent/40 bg-accent/10">
                <Icon className="h-4 w-4 text-accent" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
                <p className="text-sm font-semibold text-primary">{value}</p>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}

function FeaturedProjects({ projects }) {
  const featured = projects.filter((project) => project.is_featured);
  if (!featured.length) return null;

  return (
    <section id="projects" data-reveal className="relative z-10 scroll-mt-20 border-t border-border bg-card/20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-accent">
              <Sparkles className="h-4 w-4" />
              PROJECTS
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Selected Projects</h2>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">
              Open a project for the full overview, tech stack and links.
            </p>
          </div>
          <Link to="/projects" className={buttonClass({ variant: "cyber" })}>
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills({ categories }) {
  if (!categories.length) return null;

  return (
    <section id="skills" data-reveal className="relative z-10 scroll-mt-20 border-t border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Tech stack" title="Technical Skills">
          Languages, frameworks and tools I’ve used across my projects.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = iconFor(category.icon);
            return (
              <Card key={category.id} className="bg-card/70 p-6 hover:border-accent">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded border border-border bg-background">
                  <Icon className="h-4 w-4 text-accent" />
                </span>
                <h3 className="mb-3 font-mono text-base font-bold text-primary">{category.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill.name} className="py-1">
                      <Icon className="h-3 w-3 text-accent" />
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education({ education, activities }) {
  if (!education.length && !activities.length) return null;

  return (
    <section id="education" data-reveal className="relative z-10 scroll-mt-20 border-t border-border bg-card/20 py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Academic background" title="Education & Activities" />

        <ol className="ml-4 space-y-6 border-l-2 border-accent/40 pl-6 sm:ml-8 sm:pl-8">
          {education.map((item) => (
            <li key={item.id}>
              <Card className="p-6 sm:p-7">
                <span className="absolute -left-[33px] top-8 h-4 w-4 rounded-full border-2 border-accent bg-background sm:-left-[41px]" />
                <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-primary">{item.degree}</h3>
                    <p className="text-sm font-medium text-accent">{item.institution}</p>
                  </div>
                  {item.period && (
                    <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">{item.period}</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                  {item.result && <strong className="font-semibold text-primary">{item.result}</strong>}
                  {item.location && <span>{item.location}</span>}
                </div>
                {item.description && <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>}
              </Card>
            </li>
          ))}
        </ol>

        {activities.length > 0 && (
          <Card className="mt-8 p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-accent/40 bg-accent/10">
                <Award className="h-5 w-5 text-accent" />
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-primary">Extra-Curricular Activities</h3>
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-accent">
                  {activities.map((activity) => (
                    <li key={activity.id}>{activity.text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}

export function Homepage() {
  const { data } = usePortfolio();
  const { profile, skill_categories: skillCategories, projects, education, activities } = data;

  return (
    <div className="relative">
      <div className="hero-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[900px] opacity-30" />
      <Hero profile={profile} skillCategories={skillCategories} projects={projects} />
      <About profile={profile} education={education} />
      <FeaturedProjects projects={projects} />
      <Skills categories={skillCategories} />
      <Education education={education} activities={activities} />
      <ContactSection profile={profile} />
    </div>
  );
}
