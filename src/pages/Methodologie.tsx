import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PILLAR_COLORS = ["#5F5FD3", "#1A9E8F", "#D99A00", "#D9578A"];
const QUOTE_PHOTOS = ["35d82c472928f2c8f3ceca38c156af9f.jpg", "8fef177db370e89134897c8422012485.jpg"];
const STEP_STYLES = [
  { bg: "#F3F0FD", fg: "#363232", title: "#27276D", week: "#4141B5", sub: "#27276D", check: "#4141B5", numBg: "#FFFFFF", numFg: "#27276D" },
  { bg: "#EAE6FC", fg: "#363232", title: "#27276D", week: "#4141B5", sub: "#27276D", check: "#4141B5", numBg: "#FFFFFF", numFg: "#27276D" },
  { bg: "#27276D", fg: "#FFFFFF", title: "#FFFFFF", week: "#B9B4F5", sub: "#FFFFFF", check: "#B9B4F5", numBg: "#4141B5", numFg: "#FFFFFF" },
];

const sec: CSSProperties = { padding: "72px 24px 0", display: "flex", flexDirection: "column", gap: 32 };
const headC: CSSProperties = { display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" };
const h2s: CSSProperties = { fontSize: 44, lineHeight: 1.12, color: "#363232" };
const sub18: CSSProperties = { margin: 0, fontSize: 18, lineHeight: 1.5, maxWidth: 760 };

const Checks = ({ items, color = "#4141B5" }: { items: string[]; color?: string }) => (
  <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
    {items.map((item, i) => (
      <li key={i} style={{ display: "flex", gap: 10, fontSize: 16, lineHeight: 1.45 }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 2 }} aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Methodologie = () => {
  const { t } = useTranslation();
  const k = (key: string) => `v2.methodo.${key}`;
  const html = (key: string) => ({ __html: t(k(key)) });
  const arr = <T,>(key: string) => t(k(key), { returnObjects: true }) as T[];

  const facts = arr<{ t: string; d: string }>("facts");
  const pillars = arr<{ t: string; d: string }>("pillars.items");
  const steps = arr<{ week: string; t: string; sub?: string; items: string[] }>("steps.items");
  const quotes = arr<{ q: string; name: string; role: string }>("quotes.items");

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "48px 24px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" }}>
        <div className="st">{t(k("st"))}</div>
        <h1 className="h1p" style={{ fontSize: 60, maxWidth: 900 }} dangerouslySetInnerHTML={html("h1")} />
        <p className="lead" style={{ maxWidth: 760 }}>{t(k("lead"))}</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "18px 0", marginTop: 14 }}>
          {facts.map((fact, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4, padding: "0 28px", borderLeft: "2px solid #EAE6FC" }}>
              <span style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.3, color: "#27276D" }}>{fact.t}</span>
              <span style={{ fontSize: 15, color: "#5A5555" }}>{fact.d}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 10 }}>
          <Link className="btn b-violet" to="/eligibilite">{t(k("btn1"))}</Link>
          <Link className="btn" to="/contact" style={{ background: "#FFFFFF", color: "#4141B5", border: "1.5px solid #4141B5" }}>{t(k("btn2"))}</Link>
        </div>
      </section>

      <section className="w2-sec" style={sec}>
        <div style={headC}>
          <div className="st">{t(k("pillars.st"))}</div>
          <h2 className="h2p a" style={h2s} dangerouslySetInnerHTML={html("pillars.h2")} />
          <p style={sub18}>{t(k("pillars.p"))}</p>
        </div>
        <div className="g4 m1" style={{ gap: 32 }}>
          {pillars.map((pillar, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 10, padding: "6px 0 6px 22px", borderLeft: `3px solid ${PILLAR_COLORS[i]}` }}>
              <span className="it" style={{ fontSize: 30, lineHeight: 1, color: PILLAR_COLORS[i] }}>{i + 1}</span>
              <b style={{ fontSize: 20, lineHeight: 1.25, color: "#27276D" }}>{pillar.t}</b>
              <span style={{ fontSize: 16, lineHeight: 1.5 }}>{pillar.d}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="w2-sec" style={sec}>
        <div style={headC}>
          <div className="st">{t(k("steps.st"))}</div>
          <h2 className="h2p a" style={h2s} dangerouslySetInnerHTML={html("steps.h2")} />
          <p style={sub18}>{t(k("steps.p"))}</p>
        </div>
        <div className="g3" style={{ gap: 20, alignItems: "stretch" }}>
          {steps.map((step, i) => {
            const s = STEP_STYLES[i];
            return (
              <div key={i} className="mcard pad48" style={{ background: s.bg, color: s.fg, padding: 32, gap: 14, boxShadow: "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="numc" style={{ width: 48, height: 48, fontSize: 22, background: s.numBg, color: s.numFg }}>{i + 1}</span>
                  <span style={{ fontSize: 13, letterSpacing: ".12em", fontWeight: 700, color: s.week }}>{step.week}</span>
                </div>
                <b style={{ fontSize: 24, color: s.title }}>{step.t}</b>
                {step.sub && <span style={{ fontSize: 15, fontWeight: 700, color: s.sub }}>{step.sub}</span>}
                <Checks items={step.items} color={s.check} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="w2-sec" style={sec}>
        <div style={headC}>
          <div className="st">{t(k("quotes.st"))}</div>
          <h2 className="h2p a" style={h2s} dangerouslySetInnerHTML={html("quotes.h2")} />
        </div>
        <div className="g2" style={{ gap: 24 }}>
          {quotes.map((quote, i) => (
            <figure key={i} className="wcard" style={{ margin: 0, padding: 28, gap: 16, borderRadius: 24, display: "flex", flexDirection: "column" }}>
              <p className="it lead" style={{ color: "#27276D" }}>{quote.q}</p>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 14, marginTop: "auto" }}>
                <img src={`/v2/${QUOTE_PHOTOS[i]}`} alt="" loading="lazy" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", objectPosition: "center 30%", flex: "none" }} />
                <span style={{ fontSize: 14.5, lineHeight: 1.4 }}>
                  <b style={{ color: "#27276D" }}>{quote.name}</b>
                  <br />
                  {quote.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="w2-sec" style={sec}>
        <div className="pad48" style={{ background: "#FFF6ED", borderRadius: 32, padding: 48, display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
          <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: 18, minWidth: 0 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start", textAlign: "left" }}>
              <div className="st">{t(k("space.st"))}</div>
              <h2 className="h2p a" style={h2s} dangerouslySetInnerHTML={html("space.h2")} />
              <p style={sub18}>{t(k("space.p"))}</p>
            </div>
            <Checks items={arr<string>("space.items")} />
          </div>
          <div style={{ flex: "1 1 560px", display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
            <video
              controls
              playsInline
              preload="metadata"
              poster="/v2/20148cfff33f3322c1db41c8ebd99421.jpg"
              aria-label={t(k("space.videoAria"))}
              style={{ width: "100%", aspectRatio: "16 / 9", borderRadius: 24, boxShadow: "0 16px 40px rgba(39,39,109,.16)", background: "#FFFFFF", display: "block" }}
            >
              <source src="/v2/92efecc8fc5353180bbf03294843edfd.mp4" type="video/mp4" />
            </video>
            <span style={{ fontSize: 12, color: "#8A8484" }}>{t(k("space.note"))}</span>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={sec}>
        <div className="g2" style={{ gap: 24 }}>
          <div className="mcard pad48" style={{ padding: 36, gap: 16 }}>
            <div className="st">{t(k("legal.st"))}</div>
            <b style={{ fontSize: 26, fontWeight: 500, color: "#27276D" }} dangerouslySetInnerHTML={html("legal.h")} />
            <Checks items={arr<string>("legal.items")} />
          </div>
          <div className="mcard pad48" style={{ padding: 36, gap: 16, background: "#27276D", color: "#FFFFFF" }}>
            <div className="st" style={{ color: "#EAE6FC" }}>{t(k("beyond.st"))}</div>
            <b style={{ fontSize: 26, fontWeight: 500 }} dangerouslySetInnerHTML={html("beyond.h")} />
            <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.6 }}>{t(k("beyond.p"))}</p>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={sec}>
        <div className="g2 g2x" style={{ gap: 24, alignItems: "stretch" }}>
          <figure className="mcard pad48" style={{ margin: 0, padding: 36, gap: 18, flexDirection: "row", alignItems: "center", flexWrap: "wrap" }}>
            <img src="/v2/eff59aa59a0828646e0f21113c0a70b6.jpg" alt={t(k("xavier.alt"))} loading="lazy" style={{ width: 96, height: 96, borderRadius: "50%", objectFit: "cover", flex: "none" }} />
            <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
              <p className="it" style={{ margin: 0, fontSize: 21, lineHeight: 1.45, color: "#27276D" }}>{t(k("xavier.q"))}</p>
              <span style={{ fontSize: 15 }} dangerouslySetInnerHTML={html("xavier.who")} />
              <Link className="w2-a" to="/entreprises-labellisees" style={{ fontSize: 15, fontWeight: 700, color: "#4141B5" }}>{t(k("xavier.link"))}</Link>
            </div>
          </figure>
          <div className="mcard pad48" style={{ padding: 36, gap: 12, background: "#F3F0FD", boxShadow: "none", justifyContent: "center" }}>
            <div className="st">{t(k("price.st"))}</div>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6 }} dangerouslySetInnerHTML={html("price.p")} />
            <Link className="btn b-violet" to="/contact" style={{ alignSelf: "flex-start" }}>{t(k("price.btn"))}</Link>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "64px 24px" }}>
        <div className="cta48">
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
            <h2 className="h2p b" style={{ fontSize: 34 }} dangerouslySetInnerHTML={html("cta.h2")} />
            <p style={{ margin: 0, fontSize: 17 }}>{t(k("cta.p"))}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="btn b-white-v" to="/eligibilite">{t(k("cta.btn1"))}</Link>
            <Link className="btn b-ghost" to="/contact">{t(k("cta.btn2"))}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Methodologie;
