import Head from "expo-router/head";
import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin, PaperPlaneTilt, Phone } from "../components/Icon";
import { KineticName } from "../components/KineticName";
import { Magnetic, Reveal, Roll } from "../components/motion";
import { PROFILE } from "../constants/content";
import { useCopy } from "../components/util";

/** Composes an email in the visitor's own mail app. No third-party form service or key needed. */
function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<{ name?: string; message?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof error = {};
    if (!name.trim()) next.name = "Add your name so I know who to reply to.";
    if (message.trim().length < 10) next.message = "Add a sentence or two about the role or project.";
    setError(next);
    if (Object.keys(next).length) return;
    const subject = encodeURIComponent(`Hello from ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!error.name} aria-describedby="cf-name-err" />
        {error.name && (
          <span id="cf-name-err" className="field-error">
            {error.name}
          </span>
        )}
      </div>
      <div className="field">
        <label htmlFor="cf-msg">Message</label>
        <textarea id="cf-msg" value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!error.message} aria-describedby="cf-msg-help cf-msg-err" />
        <span id="cf-msg-help" className="field-help">
          The idea, the role or the problem you want solved.
        </span>
        {error.message && (
          <span id="cf-msg-err" className="field-error">
            {error.message}
          </span>
        )}
      </div>
      <div>
        <Magnetic>
          <button type="submit" className="btn">
            <Roll>Write the email</Roll>
            <PaperPlaneTilt className="icon" />
          </button>
        </Magnetic>
        <p className="field-help" style={{ marginTop: 12 }}>
          Opens your mail app with the message filled in.
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  const { copied, copy } = useCopy();
  const channels = [
    { icon: LinkedinLogo, label: "LinkedIn", value: PROFILE.linkedinHandle, href: PROFILE.linkedin },
    { icon: GithubLogo, label: "GitHub", value: PROFILE.githubHandle, href: PROFILE.github },
    { icon: Phone, label: "Phone", value: PROFILE.phone, copyValue: PROFILE.phoneIntl },
  ];

  return (
    <>
      <Head>
        <title>Contact | Sean-Lee Brits</title>
        <link rel="canonical" href="https://seanlee.britsco.com/contact" />
      </Head>
      <section className="container page-head">
        <KineticName lines={["Contact"]} className="page-title" delay={0.9} />
        <div className="page-intro">
          <Reveal delay={1.1}>
            <p className="t-lead">
              I'm open to full-time roles, contracts and freelance work. Mobile, web or backend, if you have an idea, I'd like to hear it.
            </p>
          </Reveal>
          <Reveal delay={1.2}>
            <span className="status">
              <span className="status-dot" aria-hidden />
              Open to new roles
            </span>
          </Reveal>
        </div>

        <Reveal delay={1.3} y={40}>
          <div className="email-fit" style={{ marginTop: "clamp(56px, 7vw, 110px)" }}>
            <a className="email-big" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <div className="footer-actions">
              <Magnetic>
                <a className="btn" href={`mailto:${PROFILE.email}`}>
                  <EnvelopeSimple className="icon" />
                  <Roll>Email me</Roll>
                </a>
              </Magnetic>
              <button type="button" className="btn btn-ghost" onClick={() => copy("email", PROFILE.email)}>
                {copied === "email" ? <Check className="icon" /> : <Copy className="icon" />}
                <span aria-live="polite">{copied === "email" ? "Copied" : "Copy address"}</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section container contact-grid">
        <div>
          <h2 className="t-h3" style={{ marginBottom: 24 }}>
            Elsewhere
          </h2>
          <div className="channels">
            {channels.map((c, i) => {
              const inner = (
                <>
                  <span className="channel-icon">
                    <c.icon />
                  </span>
                  <span>
                    <span className="channel-label" style={{ display: "block" }}>
                      {c.label}
                    </span>
                    <span className="channel-value">{c.value}</span>
                  </span>
                  <span className="channel-action">
                    {c.href ? (
                      <>
                        Open <ArrowUpRight className="icon-arrow-ne" />
                      </>
                    ) : copied === c.label ? (
                      <>
                        Copied <Check />
                      </>
                    ) : (
                      <>
                        Copy <Copy />
                      </>
                    )}
                  </span>
                </>
              );
              return (
                <Reveal key={c.label} delay={i * 0.06} y={20}>
                  {c.href ? (
                    <a className="channel" href={c.href} target="_blank" rel="noopener noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <button type="button" className="channel" onClick={() => copy(c.label, c.copyValue ?? c.value)} aria-label={`Copy phone number ${c.value}`}>
                      {inner}
                    </button>
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={0.2} y={20}>
              <div className="channel">
                <span className="channel-icon">
                  <MapPin />
                </span>
                <span>
                  <span className="channel-label" style={{ display: "block" }}>
                    Based in
                  </span>
                  <span className="channel-value">{PROFILE.location}</span>
                </span>
                <span />
              </div>
            </Reveal>
          </div>
        </div>
        <Reveal y={50}>
          <h2 className="t-h3" style={{ marginBottom: 24 }}>
            Send a message
          </h2>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
