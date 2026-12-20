import { useState } from "react";
import {
  AlertCircle,
  BriefcaseBusiness,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
  Terminal,
  UserRound,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { sendContactMessage } from "../lib/api";
import { displayUrl } from "../lib/format";
import { Card } from "./ui/Card";
import { Field } from "./ui/Field";
import { SectionHeading } from "./ui/SectionHeading";
import { buttonClass } from "./ui/button";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

function Channel({ label, href, icon: Icon, children, external = false }) {
  return (
    <div className="rounded-lg bg-background/60 p-3">
      <span className="mb-0.5 flex items-center gap-1.5 text-[10px] uppercase text-muted-foreground">
        <Icon className="h-3 w-3 text-accent" />
        {label}
      </span>
      {href ? (
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          className="break-all text-sm font-semibold text-primary hover:text-accent"
        >
          {children}
        </a>
      ) : (
        <span className="text-sm font-semibold text-primary">{children}</span>
      )}
    </div>
  );
}

export function ContactSection({ profile }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: "idle", error: "", fields: {} });

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setStatus({ state: "sending", error: "", fields: {} });
    try {
      await sendContactMessage(form);
      setForm(EMPTY);
      setStatus({ state: "sent", error: "", fields: {} });
    } catch (error) {
      const fields = Object.fromEntries(
        Object.entries(error.fields || {}).map(([key, value]) => [key, [].concat(value).join(" ")]),
      );
      const message = Object.keys(fields).length ? "Please fix the highlighted fields." : error.message;
      setStatus({ state: "error", error: message, fields });
    }
  };

  const sending = status.state === "sending";

  return (
    <section id="contact" data-reveal className="relative scroll-mt-20 border-t border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Contact" title="Get in Touch">
          Have an opportunity, a question about my projects or an idea to build? Send a message here or email me
          directly.
        </SectionHeading>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <Card className="space-y-4 bg-card/60 p-4 font-mono text-xs sm:p-6 lg:col-span-5">
            <p className="flex items-center gap-2 pb-1 font-semibold uppercase tracking-wider text-primary">
              <Terminal className="h-4 w-4 text-accent" />
              contact_channels.log
            </p>
            <Channel label="Email" href={`mailto:${profile.email}`} icon={Mail}>
              {profile.email}
            </Channel>
            {profile.secondary_email && (
              <Channel label="Academic email" href={`mailto:${profile.secondary_email}`} icon={Mail}>
                {profile.secondary_email}
              </Channel>
            )}
            {profile.phone && (
              <Channel label="Phone" href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`} icon={Phone}>
                {profile.phone}
              </Channel>
            )}
            {profile.github_url && (
              <Channel label="GitHub" href={profile.github_url} icon={FaGithub} external>
                {displayUrl(profile.github_url)}
              </Channel>
            )}
            {profile.linkedin_url && (
              <Channel label="LinkedIn" href={profile.linkedin_url} icon={FaLinkedin} external>
                {displayUrl(profile.linkedin_url)}
              </Channel>
            )}
            {profile.location && (
              <Channel label="Location" icon={MapPin}>
                {profile.location}
              </Channel>
            )}
          </Card>

          <Card className="relative overflow-hidden p-4 shadow-xl sm:p-8 lg:col-span-7">
            {status.state === "sent" ? (
              <div
                role="status"
                className="space-y-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-8 text-center"
              >
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-300">Message sent</h3>
                <p className="text-sm text-muted-foreground">Thanks for reaching out. I’ll get back to you soon.</p>
                <button
                  type="button"
                  onClick={() => setStatus({ state: "idle", error: "", fields: {} })}
                  className={buttonClass({ variant: "cyber", size: "sm" })}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <p className="flex items-center gap-2 pb-2 text-sm font-semibold text-primary">
                  <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                  Send a message
                </p>

                {status.error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-700 dark:text-rose-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {status.error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="contact-name" name="name" label="Your name" icon={UserRound} required maxLength={120}
                    value={form.name} onChange={update} error={status.fields.name} autoComplete="name" />
                  <Field id="contact-email" name="email" type="email" label="Your email" icon={Mail} required
                    value={form.email} onChange={update} error={status.fields.email} autoComplete="email" />
                </div>
                <Field id="contact-subject" name="subject" label="Subject" icon={BriefcaseBusiness} required maxLength={200}
                  value={form.subject} onChange={update} error={status.fields.subject} />
                <Field id="contact-message" name="message" label="Message" icon={MessageSquareText} required multiline
                  rows={5} maxLength={5000} value={form.message} onChange={update} error={status.fields.message} />

                {/* Honeypot for bots: hidden from people and screen readers. */}
                <input type="text" name="website" value={form.website} onChange={update} tabIndex={-1}
                  autoComplete="off" aria-hidden="true" className="hidden" />

                <button type="submit" disabled={sending} className={buttonClass({ size: "lg", className: "mt-2 w-full" })}>
                  {sending ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
