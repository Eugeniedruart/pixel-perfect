import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const DONE = [
  { src: "15fcac5ca41d72473ea10e031c5ba24f.jpg", color: "#6666D9" },
  { src: "66cbe0baf983628302a95176b7d2e6f1.jpg", color: "#27276D" },
  { src: "d2ba720711c9032e001b43ad259598ca.jpg", color: "#4141B5" },
  { src: "205191322efbe4dafece2296856367a2.jpg", color: "#C52221" },
];
const BARS = [72, 58, 81, 46];
const PILLS = ["#EAE6FC", "#EAE6FC", "#F3F1FB", "#F3F1FB"];
const CHART = [35, 42, 48, 55, 63, 78];
const KPI_COLORS = ["#27276D", "#4141B5", "#6666D9"];

const decoCard: CSSProperties = { position: "absolute", borderRadius: 16, boxShadow: "0 14px 34px rgba(39,39,109,.18)" };
const planGrid: CSSProperties = { display: "grid", gridTemplateColumns: "1.6fr .8fr .7fr", gap: 8 };

const Conseil = () => {
  const { t } = useTranslation();
  const k = (key: string) => `v2.conseil.${key}`;
  const html = (key: string) => ({ __html: t(k(key)) });
  const arr = <T,>(key: string) => t(k(key), { returnObjects: true }) as T[];
  const arnaud = (t("v2.home.testimonials", { returnObjects: true }) as { name: string; role: string }[]).find((item) => item.name === "Arnaud Guibret");

  const situations = arr<string>("situations.items");
  const missions = arr<string>("missions.items");
  const steps = arr<{ t: string; d: string }>("method.steps");
  const deliverables = arr<{ t: string; d: string; badge?: string }>("deliver.items");
  const c1rows = arr<string>("deliver.deco.c1.rows");
  const c2head = arr<string>("deliver.deco.c2.head");
  const c2rows = arr<string[]>("deliver.deco.c2.rows");
  const kpis = arr<{ v: string; l: string }>("deliver.deco.c3.kpis");
  const done = arr<{ tag: string; t: string; d: string }>("done.items");
  const extMissions = arr<string>("ext.missions");
  const formats = arr<{ tag: string; t: string; d: string }>("ext.formats");
  const practical = arr<string>("practical.rows");

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "48px 24px 24px", display: "flex", flexWrap: "wrap", gap: 48, alignItems: "center" }}>
        <div style={{ flex: "1 1 460px", maxWidth: 820, display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <div className="st">{t(k("st"))}</div>
          <h1 className="h1p" style={{ fontSize: 56 }} dangerouslySetInnerHTML={html("h1")} />
          <p className="lead">{t(k("lead"))}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="btn b-violet" to="/contact">{t(k("btn1"))}</Link>
            <Link className="btn" to="/" style={{ background: "#FFFFFF", color: "#4141B5", border: "1.5px solid #4141B5" }}>{t(k("btn2"))}</Link>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "64px 24px 0", display: "flex", flexDirection: "column", gap: 24 }}>
        <div className="st">{t(k("situations.st"))}</div>
        <h2 className="h2p a" style={{ fontSize: 50, lineHeight: 1.12 }} dangerouslySetInnerHTML={html("situations.h2")} />
        <div className="g2" style={{ gap: 14 }}>
          {situations.map((item, i) => (
            <div key={i} className="wcard" style={{ borderRadius: 18, padding: "22px 24px", display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 30, height: 30, borderRadius: "50%", background: "#6666D9", color: "#FFFFFF", fontSize: 16, fontWeight: 700 }}>✓</span>
              <span style={{ fontSize: 18.5, lineHeight: 1.4, color: "#27276D", fontWeight: 500 }}>{item}</span>
            </div>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: 17 }}>{t(k("situations.note"))}</p>
      </section>

      <section id="missions" className="w2-sec" style={{ padding: "72px 24px 0", display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <figure style={{ flex: "1 1 420px", margin: 0, position: "relative", minWidth: 0 }}>
          <img src="/v2/05b07886628005436632f9a305888556.jpg" alt={t(k("missions.imgAlt"))} style={{ width: "100%", height: 600, objectFit: "cover", borderRadius: 24, display: "block" }} />
          <figcaption className="cb" style={{ position: "absolute", right: -20, bottom: 28, background: "#FFFFFF", borderRadius: 18, padding: "20px 22px", boxShadow: "0 10px 28px rgba(39,39,109,.2)", maxWidth: 330, display: "flex", flexDirection: "column", gap: 10 }}>
            <span role="img" aria-label={t(k("missions.starsAria"))} style={{ color: "#F2B705", fontSize: 18, letterSpacing: 3 }}>★★★★★</span>
            <span className="it" style={{ fontSize: 16, color: "#27276D", lineHeight: 1.45 }}>{t(k("missions.quote"))}</span>
            <span style={{ fontSize: 14 }} dangerouslySetInnerHTML={html("missions.author")} />
          </figcaption>
        </figure>
        <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
          <div className="st">{t(k("missions.st"))}</div>
          <h2 className="h2p b" style={{ fontSize: 38, lineHeight: 1.15 }} dangerouslySetInnerHTML={html("missions.h2")} />
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>{t(k("missions.p"))}</p>
          <span style={{ alignSelf: "flex-start", padding: "4px 12px", borderRadius: 14, background: "#EAE6FC", color: "#4141B5", fontSize: 12.5, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase" }}>{t(k("missions.eg"))}</span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {missions.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 16, padding: "20px 0", borderTop: "1px solid #D9D3F5" }}>
                <span style={{ flex: "none", width: 10, height: 10, borderRadius: "50%", background: "#6666D9", marginTop: 11 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <h3 style={{ margin: 0, fontSize: 23, fontWeight: 600, color: "#27276D" }}>{item}</h3>
                </div>
              </div>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: 16, color: "#4141B5", fontWeight: 600 }}>{t(k("missions.more"))}</p>
        </div>
      </section>

      <section style={{ margin: "80px 0 0", background: "#EAE6FC" }}>
        <div className="w2-sec" style={{ padding: "64px 24px", display: "flex", flexDirection: "column", gap: 36 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "flex-end" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="st">{t(k("method.st"))}</div>
              <h2 className="h2p b" style={{ fontSize: 38, lineHeight: 1.15 }} dangerouslySetInnerHTML={html("method.h2")} />
            </div>
            <p style={{ margin: 0, maxWidth: 420, fontSize: 16.5, lineHeight: 1.5 }}>{t(k("method.p"))}</p>
          </div>
          <div className="g4" style={{ position: "relative", gap: 32 }}>
            <div style={{ position: "absolute", top: 28, left: 28, right: "12%", height: 2, background: "#27276D", opacity: 0.35 }} />
            {steps.map((step, i) => (
              <div key={i} style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                <span className="cb" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: "50%", background: i === 0 ? "#27276D" : "#FFFFFF", color: i === 0 ? "#FFFFFF" : "#27276D", border: "2px solid #27276D", fontSize: 22, fontWeight: 700 }}>{i + 1}</span>
                <h3 style={{ margin: 0, fontSize: 21, fontWeight: 600, color: "#27276D" }}>{step.t}</h3>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "80px 24px 0", display: "flex", flexWrap: "wrap", gap: 56, alignItems: "center" }}>
        <div style={{ flex: "1 1 500px", display: "flex", flexDirection: "column", gap: 22, minWidth: 0 }}>
          <div className="st">{t(k("deliver.st"))}</div>
          <h2 className="h2p b" style={{ fontSize: 38, lineHeight: 1.15 }} dangerouslySetInnerHTML={html("deliver.h2")} />
          <div className="g2" style={{ gap: "22px 28px" }}>
            {deliverables.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", background: item.badge ? "#6666D9" : "#EAE6FC", color: item.badge ? "#FFFFFF" : "#4141B5", fontSize: 14, fontWeight: 700, marginTop: 2 }}>✓</span>
                <div>
                  {item.badge && (
                    <>
                      <span style={{ display: "inline-block", marginBottom: 6, padding: "3px 10px", borderRadius: 12, background: "#EAE6FC", color: "#4141B5", fontSize: 12, fontWeight: 700, letterSpacing: ".06em" }}>{item.badge}</span>
                      <br />
                    </>
                  )}
                  <b style={{ fontSize: 18, color: "#27276D" }}>{item.t}</b>
                  <p style={{ margin: "4px 0 0", fontSize: 15.5, lineHeight: 1.45 }}>{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="deco" style={{ flex: "1 1 460px", position: "relative", height: 520 }}>
          <div className="cb" style={{ ...decoCard, left: 0, top: 0, width: 300, background: "#27276D", padding: 24, display: "flex", flexDirection: "column", gap: 14, transform: "rotate(-4deg)" }}>
            <span style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "#CFC8F5", fontWeight: 700 }}>{t(k("deliver.deco.c1.k"))}</span>
            <span className="it" style={{ fontSize: 22, color: "#FFFFFF", lineHeight: 1.25 }}>{t(k("deliver.deco.c1.title"))}</span>
            {c1rows.map((row, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "#EAE6FC" }}>
                <span style={{ width: 110 }}>{row}</span>
                <span style={{ flex: 1, height: 8, borderRadius: 4, background: "rgba(255,255,255,.18)" }}>
                  <span style={{ display: "block", width: `${BARS[i]}%`, height: "100%", borderRadius: 4, background: "#CFC8F5" }} />
                </span>
              </div>
            ))}
          </div>
          <div className="cb" style={{ ...decoCard, right: 0, top: 70, width: 330, background: "#FFFFFF", padding: "20px 22px", transform: "rotate(3deg)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <b style={{ fontSize: 15, color: "#27276D" }}>{t(k("deliver.deco.c2.title"))}</b>
              <span style={{ fontSize: 11, color: "#6666D9", fontWeight: 700 }}>{t(k("deliver.deco.c2.count"))}</span>
            </div>
            <div style={{ ...planGrid, fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".08em", color: "#8A8AA0", paddingBottom: 4 }}>
              {c2head.map((head) => <span key={head}>{head}</span>)}
            </div>
            {c2rows.map((row, i) => (
              <div key={i} style={{ ...planGrid, padding: "9px 0", borderTop: "1px solid #EEE", fontSize: 12, alignItems: "center" }}>
                <span>{row[0]}</span>
                <span style={{ color: "#6B6B80" }}>{row[1]}</span>
                <span style={{ justifySelf: "start", padding: "2px 8px", borderRadius: 10, background: PILLS[i], color: "#27276D", fontWeight: 600 }}>{row[2]}</span>
              </div>
            ))}
          </div>
          <div className="cb" style={{ ...decoCard, left: 40, bottom: 0, width: 330, background: "#FFFFFF", padding: "20px 22px", transform: "rotate(-1.5deg)", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <b style={{ fontSize: 15, color: "#27276D" }}>{t(k("deliver.deco.c3.title"))}</b>
              <span style={{ padding: "2px 8px", borderRadius: 10, background: "#27276D", color: "#FFFFFF", fontSize: 10.5, fontWeight: 700 }}>{t(k("deliver.deco.c3.badge"))}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              {kpis.map((kpi, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <b style={{ fontSize: 24, color: KPI_COLORS[i] }}>{kpi.v}</b>
                  <span style={{ fontSize: 11, color: "#6B6B80" }}>{kpi.l}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 54 }}>
              {CHART.map((h, i) => (
                <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "4px 4px 0 0", background: i === CHART.length - 1 ? "#6666D9" : "#D9D3F5" }} />
              ))}
            </div>
            <span style={{ fontSize: 10.5, color: "#8A8AA0" }}>{t(k("deliver.deco.c3.note"))}</span>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "72px 24px 0", display: "flex", flexDirection: "column", gap: 22 }}>
        <div className="st">{t(k("done.st"))}</div>
        <h2 className="h2p b" style={{ fontSize: 38, lineHeight: 1.15 }} dangerouslySetInnerHTML={html("done.h2")} />
        <div className="g4 m1" style={{ gap: 20 }}>
          {done.map((item, i) => (
            <article key={i} className="wcard" style={{ borderRadius: 24, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ position: "relative", height: 190 }}>
                <img src={`/v2/${DONE[i].src}`} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <span style={{ position: "absolute", left: 16, top: 16, padding: "5px 12px", borderRadius: 14, background: DONE[i].color, color: "#FFFFFF", fontSize: 12.5, fontWeight: 700 }}>{item.tag}</span>
              </div>
              <div style={{ padding: "22px 22px 24px", display: "flex", flexDirection: "column", gap: 10, borderTop: `5px solid ${DONE[i].color}`, flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600, color: "#27276D", lineHeight: 1.25 }}>{item.t}</h3>
                <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.5 }}>{item.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="externalise" style={{ margin: "72px 0 0", background: "#27276D", color: "#FFFFFF" }}>
        <div className="w2-sec" style={{ padding: "64px 24px", display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 40, alignItems: "flex-start" }}>
            <div style={{ flex: "1 1 460px", display: "flex", flexDirection: "column", gap: 16, minWidth: 0 }}>
              <div style={{ fontSize: 14, letterSpacing: ".15em", textTransform: "uppercase", color: "#CFC8F5", fontWeight: 700 }}>{t(k("ext.kicker"))}</div>
              <h2 className="h2p a" style={{ fontSize: 40, lineHeight: 1.15 }} dangerouslySetInnerHTML={html("ext.h2")} />
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, color: "#EAE6FC" }}>{t(k("ext.p"))}</p>
              <p className="ext-who" style={{ margin: 0, fontSize: 16, color: "#EAE6FC" }} dangerouslySetInnerHTML={html("ext.forWho")} />
            </div>
            <div className="cb" style={{ flex: "1 1 420px", background: "rgba(255,255,255,.08)", borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 12 }}>
              <b style={{ fontSize: 20 }}>{t(k("ext.missionsTitle"))}</b>
              <ul className="ul" style={{ gap: 9, fontSize: 16, lineHeight: 1.45, color: "#EAE6FC" }}>
                {extMissions.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>
          <div className="g3" style={{ gap: 20, color: "#363232" }}>
            {formats.map((format, i) => (
              <div key={i} className="wcard" style={{ borderRadius: 24, padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
                <span className="tag">{format.tag}</span>
                <b style={{ fontSize: 24, color: "#27276D" }}>{format.t}</b>
                <span style={{ fontSize: 16, lineHeight: 1.45 }}>{format.d}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 15, color: "#CFC8F5" }}>{t(k("ext.note"))}</span>
            <Link className="btn" to="/contact" style={{ background: "#FFFFFF", color: "#27276D" }}>{t(k("ext.cta"))}</Link>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "64px 24px 0", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
        <figure className="wcard cb" style={{ flex: "2 1 560px", margin: 0, borderRadius: 24, padding: 36, display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
          <div role="img" aria-label={t(k("quote.starsAria"))} style={{ color: "#F2B705", fontSize: 22, letterSpacing: 4 }}>★★★★★</div>
          <blockquote className="it" style={{ margin: 0, fontSize: 24, lineHeight: 1.45, color: "#27276D" }}>{t(k("quote.q"))}</blockquote>
          <figcaption style={{ fontSize: 15, display: "flex", alignItems: "center", gap: 14 }}>
            <img src="/v2/c232ead7511da9156a24ccd3a3eac278.jpg" alt="" loading="lazy" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", objectPosition: "center 30%", flex: "none" }} />
            <span><b>{arnaud?.name}</b><br />{arnaud?.role}</span>
          </figcaption>
        </figure>
        <aside className="aside-p cb">
          <h3>{t(k("practical.title"))}</h3>
          {practical.map((row, i) => <p key={i} style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: row }} />)}
          <Link className="btn b-violet" to="/contact" style={{ marginTop: 8 }}>{t(k("practical.cta"))}</Link>
        </aside>
      </section>

      <section className="w2-sec" style={{ padding: "64px 24px" }}>
        <div className="cta48">
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
            <h2 className="h2p b" style={{ fontSize: 34 }} dangerouslySetInnerHTML={html("cta.h2")} />
            <p style={{ margin: 0, fontSize: 17 }}>{t(k("cta.p"))}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="btn b-white-v" to="/contact">{t(k("cta.btn1"))}</Link>
            <Link className="btn b-ghost" to="/">{t(k("cta.btn2"))}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Conseil;
