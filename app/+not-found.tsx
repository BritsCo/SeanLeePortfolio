import Head from "expo-router/head";
import { ArrowLeft, ArrowRight, MapPin } from "../components/Icon";
import { KineticName } from "../components/KineticName";
import { Reveal, Roll } from "../components/motion";
import { A } from "../components/Transition";

const LINKS = [
  { href: "/projects", label: "Work", note: "Case studies and the apps behind them" },
  { href: "/about", label: "About", note: "Background, experience and skills" },
  { href: "/contact", label: "Contact", note: "Email, LinkedIn and GitHub" },
];

/** Every unknown address lands here (served as dist/404.html in production). */
export default function NotFound() {
  return (
    <>
      <Head>
        <title>Page not found, Sean-Lee Brits</title>
        <meta name="robots" content="noindex" />
      </Head>
      <section className="container page-head nf">
        <div className="nf-tag">
          <MapPin className="icon" weight="fill" />
          <span>Error 404</span>
        </div>

        <KineticName lines={["404"]} delay={0.6} className="kinetic nf-code" />

        <Reveal delay={0.9}>
          <p className="t-h2 nf-title">This page is off the map.</p>
          <p className="t-lead nf-lead">
            The link may be broken, or the page may have moved. Here's where you can go instead.
          </p>
          <div className="nf-actions">
            <A href="/" className="btn">
              <ArrowLeft className="icon" />
              <Roll>Back home</Roll>
            </A>
          </div>
        </Reveal>

        <Reveal delay={1.1}>
          <ul className="nf-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <A href={l.href} className="nf-link">
                  <span className="nf-link-label">{l.label}</span>
                  <span className="nf-link-note t-small">{l.note}</span>
                  <ArrowRight className="icon icon-arrow" />
                </A>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
