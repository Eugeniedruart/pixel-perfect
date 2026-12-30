import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClickVideo from "@/components/v2/ClickVideo";

type TopCard = { tag: string; title: string; quote: string; items: string[]; cta: string };

const TOP = [
  { bg: "#FFFFFF", color: "#363232", numBg: "#EAE6FC", numColor: "#27276D", quote: "#5A5555", btnBg: "#4141B5", btnColor: "#FFFFFF", href: "#sectoriel" },
  { bg: "#27276D", color: "#FFFFFF", numBg: "#6666D9", numColor: "#FFFFFF", quote: "#EAE6FC", btnBg: "#FFFFFF", btnColor: "#27276D", href: "#reseau" },
];

const cell: CSSProperties = { padding: "14px 16px", fontSize: 15.5, borderTop: "1px solid #EAE6FC" };
const colHead: CSSProperties = { textAlign: "left", padding: "18px 16px", fontSize: 18, color: "#27276D" };
const kicker: CSSProperties = { fontSize: 14, letterSpacing: ".15em", textTransform: "uppercase", fontWeight: 700 };
const videoStyle: CSSProperties = { width: "100%", maxWidth: 960, alignSelf: "center", background: "#FFF6ED" };

const Benchmark = () => {
  const { t } = useTranslation();
  const k = (key: string) => `v2.benchmark.${key}`;
  const html = (key: string) => ({ __html: t(k(key)) });
  const arr = <T,>(key: string) => t(k(key), { returnObjects: true }) as T[];

  const cards = arr<TopCard>("cards");
  const steps = arr<{ n: string; t: string; d: string }>("sect.steps");
  const chips = arr<string>("net.chips");
  const cols = arr<{ t: string; items: string[] }>("net.cols");
  const rows = arr<{ h: string; a: string; b: string }>("table.rows");
  const names = arr<string>("pillars.names");
  const practical = arr<string>("practical.rows");
  const annabelle = (t("v2.home.testimonials", { returnObjects: true }) as { name: string; role: string }[]).find((item) => item.name === "Annabelle Sadet");

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "48px 24px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" }}>
        <div className="st">{t(k("st"))}</div>
        <h1 className="h1p" style={{ fontSize: 60, maxWidth: 900 }} dangerouslySetInnerHTML={html("h1")} />
        <p className="lead" style={{ maxWidth: 760 }}>{t(k("lead"))}</p>
      </section>

      <section className="w2-sec" style={{ padding: "24px 24px 0", display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="g2" style={{ gap: 20 }}>
          {cards.map((card, i) => (
            <div key={i} style={{ background: TOP[i].bg, color: TOP[i].color, borderRadius: 28, padding: 36, boxShadow: "0 6px 20px rgba(54,50,50,.12)", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span className="numc" style={{ width: 56, height: 56, background: TOP[i].numBg, color: TOP[i].numColor, fontSize: 28 }}>{i + 1}</span>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 999, background: TOP[i].numBg, color: TOP[i].numColor }}>{card.tag}</span>
              </div>
              <h2 className="h2p b" style={{ fontSize: 34 }}>{card.title}</h2>
              <p className="it" style={{ margin: 0, fontSize: 20, color: TOP[i].quote }}>{card.quote}</p>
              <ul className="ul" style={{ gap: 8, fontSize: 16, lineHeight: 1.45 }}>
                {card.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
              <a className="btn" href={TOP[i].href} style={{ background: TOP[i].btnBg, color: TOP[i].btnColor, alignSelf: "flex-start", marginTop: "auto" }}>{card.cta}</a>
            </div>
          ))}
        </div>
      </section>

      <section id="sectoriel" className="w2-sec sp" style={{ padding: "64px 24px 0" }}>
        <div className="wcard box48" style={{ borderRadius: 32, padding: 48, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span className="numc" style={{ width: 48, height: 48, background: "#EAE6FC", color: "#27276D", fontSize: 24 }}>1</span>
            <span style={{ ...kicker, color: "#4141B5" }}>{t(k("sect.kicker"))}</span>
          </div>
          <h2 className="h2p b" style={{ fontSize: 36 }} dangerouslySetInnerHTML={html("sect.h2")} />
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, maxWidth: 820 }}>{t(k("sect.p"))}</p>
          <ClickVideo video="/v2/c84d3d0aa3b2af8d6dd80d6831292f66.mp4" poster="/v2/benchmark-sectoriel-poster.jpg" muted alt={t(k("sect.videoAria"))} style={{ ...videoStyle, boxShadow: "0 6px 20px rgba(54,50,50,.12)" }} />
          <div className="g3" style={{ gap: 20 }}>
            {steps.map((step, i) => (
              <div key={i} className="wcard" style={{ borderRadius: 24, padding: 26, display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="tag">{step.n}</span>
                <b style={{ fontSize: 20, color: "#27276D" }}>{step.t}</b>
                <span style={{ fontSize: 16, lineHeight: 1.45 }}>{step.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reseau" className="spm" style={{ margin: "80px 0 0", background: "#27276D", color: "#FFFFFF" }}>
        <div className="w2-sec spi" style={{ padding: "72px 24px", display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
            <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span className="numc" style={{ width: 48, height: 48, background: "#6666D9", color: "#FFFFFF", fontSize: 24 }}>2</span>
                <span style={{ ...kicker, color: "#EAE6FC" }}>{t(k("net.kicker"))}</span>
              </div>
              <h2 className="h2p a" style={{ fontSize: 40, lineHeight: 1.15 }} dangerouslySetInnerHTML={html("net.h2")} />
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: "#EAE6FC" }}>{t(k("net.p"))}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ fontSize: 15, color: "#CFC8F5" }}>{t(k("net.canInclude"))}</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {chips.map((chip) => (
                    <span key={chip} style={{ padding: "8px 14px", borderRadius: 999, background: "rgba(255,255,255,.1)", fontSize: 14, fontWeight: 700 }}>{chip}</span>
                  ))}
                </div>
              </div>
            </div>
            <figure style={{ flex: "1 1 520px", margin: 0, minWidth: 0 }}>
              <img src="/v2/8e727c4f3f93d70e63a5cbb05573c7dc.png" alt={t(k("net.imgAlt"))} style={{ width: "100%", height: "auto", borderRadius: 20, display: "block" }} />
              <figcaption style={{ fontSize: 13, color: "#CFC8F5", fontStyle: "italic", marginTop: 8 }}>{t(k("net.caption"))}</figcaption>
            </figure>
          </div>
          <div className="g3" style={{ gap: 20, color: "#363232" }}>
            {cols.map((col, i) => (
              <div key={i} style={{ background: i === 2 ? "#EAE6FC" : "#FFFFFF", borderRadius: 24, padding: 28, boxShadow: "0 6px 20px rgba(54,50,50,.12)", display: "flex", flexDirection: "column", gap: 10 }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: i === 2 ? "#27276D" : undefined }}>{col.t}</h3>
                <ul className="ul" style={{ gap: 9, fontSize: 16, lineHeight: 1.45 }}>
                  {col.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <ClickVideo video="/v2/59ae3e030fb2d4c791031fc806051f75.mp4" poster="/v2/benchmark-reseau-poster.jpg" muted alt={t(k("net.videoAria"))} style={videoStyle} />
        </div>
      </section>

      <section className="w2-sec sp" style={{ padding: "72px 24px 0", display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="st">{t(k("table.st"))}</div>
        <h2 className="h2p b" style={{ fontSize: 36 }} dangerouslySetInnerHTML={html("table.h2")} />
        <div className="wcard w2-cmp" style={{ borderRadius: 24, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ padding: 16 }} />
                <th scope="col" style={colHead}>{t(k("table.colA"))}</th>
                <th scope="col" style={colHead}>{t(k("table.colB"))}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <th scope="row" style={{ textAlign: "left", padding: "14px 16px", fontSize: 14, color: "#4141B5", width: "18%", borderTop: "1px solid #EAE6FC" }}>{row.h}</th>
                  <td style={cell} data-l={t(k("table.colA"))}>{row.a}</td>
                  <td style={cell} data-l={t(k("table.colB"))}>{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="w2-sec sp" style={{ padding: "64px 24px 0", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
        <div style={{ flex: "2 1 560px", display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <div className="st">{t(k("pillars.st"))}</div>
          <h2 className="h2p b" style={{ fontSize: 36 }} dangerouslySetInnerHTML={html("pillars.h2")} />
          <p style={{ margin: 0, fontSize: 17 }}>{t(k("pillars.p"))}</p>
          <div className="g2" style={{ gap: 16 }}>
            {names.map((name, i) => (
              <div key={i} className="wcard" style={{ borderRadius: 20, padding: 22, display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontSize: 12, letterSpacing: ".12em", color: "#4141B5", fontWeight: 700 }}>{t(k("pillars.word"))} {i + 1}</span>
                <b style={{ fontSize: 18, color: "#27276D", lineHeight: 1.3 }}>{name}</b>
              </div>
            ))}
          </div>
        </div>
        <aside className="aside-p cb">
          <h3>{t(k("practical.title"))}</h3>
          {practical.map((row, i) => <p key={i} style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: row }} />)}
          <Link className="btn b-violet" to="/contact" style={{ marginTop: 8 }}>{t(k("practical.cta"))}</Link>
        </aside>
      </section>

      <section className="w2-sec" style={{ padding: "56px 24px 0" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <figure className="wcard" style={{ margin: 0, padding: 28, gap: 16, borderRadius: 24, display: "flex", flexDirection: "column" }}>
            <p className="it" style={{ margin: 0, fontSize: 22, lineHeight: 1.5, color: "#27276D" }}>{t(k("quote.q"))}</p>
            <figcaption style={{ display: "flex", alignItems: "center", gap: 14, marginTop: "auto" }}>
              <img src="/v2/35d82c472928f2c8f3ceca38c156af9f.jpg" alt="" loading="lazy" className="ava" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", objectPosition: "center 30%", flex: "none" }} />
              <span style={{ fontSize: 14.5, lineHeight: 1.4 }}><b style={{ color: "#27276D" }}>{annabelle?.name}</b><br />{annabelle?.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="w2-sec sp spb" style={{ padding: "64px 24px" }}>
        <div className="cta48">
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
            <h2 className="h2p b" style={{ fontSize: 34 }} dangerouslySetInnerHTML={html("cta.h2")} />
            <p style={{ margin: 0, fontSize: 17 }}>{t(k("cta.p"))}</p>
          </div>
          <div className="btns">
            <Link className="btn b-white-v" to="/contact">{t(k("cta.btn1"))}</Link>
            <Link className="btn b-ghost" to="/">{t(k("cta.btn2"))}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Benchmark;
