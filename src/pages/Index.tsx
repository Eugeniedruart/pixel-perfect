import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const img = (name: string) => `/v2/${name}`;

const LOGOS = [
  { src: "790976f71d1f92b644e80dd57ced3a4e.png", alt: "Kanoma", h: 34 },
  { src: "e216b83489d1019843a5207254f74f98.png", alt: "Mobiapps", h: 22 },
  { src: "d257dbc86282e68b290b5406a72cab68.png", alt: "La Cité des Congrès de Nantes", h: 40 },
  { src: "e1163bb298ffe862c5bff6f3531e4583.png", alt: "Prolaser", h: 18 },
  { src: "004f4d32f3465e90c048dc63cac92f41.png", alt: "Valeuriad", h: 36 },
  { src: "08672189ff6079e0ad4dbcd37fd2c5b8.png", alt: "Bpifrance", h: 30 },
  { src: "434915c08100c5c21711d1916c159406.png", alt: "Région Pays de la Loire", h: 44 },
  { src: "768c8799f5bc68ced2e5dbfd83148a07.png", alt: "La French Tech", h: 44 },
];

const TESTIMONIAL_IMAGES = [
  { src: "280ec9ffc7d6ede15e37d36f8251d67d.jpg", pos: "center 30%" },
  { src: "01f1c84da2af8b18952bd8d977b3fae9.jpg", pos: "center 25%" },
  { src: "d52f1719cf7863d24aeebe765f261602.jpg", pos: "center 25%" },
  { src: "8fef177db370e89134897c8422012485.jpg", pos: "center 30%" },
  { src: "c6039c3906d9c9e3bf27c831b1d8e8c4.jpg", pos: "center center" },
  { src: "c818f70e9225dcc420745de837c3df19.jpg", pos: "center 60%" },
  { src: "35d82c472928f2c8f3ceca38c156af9f.jpg", pos: "center center" },
  { src: "c232ead7511da9156a24ccd3a3eac278.jpg", pos: "center center" },
];

// Schéma des 4 piliers (maquette v2) : arc, icône, repère et libellé de chaque pilier.
const PILLARS = [
  {
    right: true, y: 62.3, color: "#5F5FD3", from: "#8F8FEA", dark: "#3F3FB0", pill: "#ECECFB", list: "#4F4FC8",
    g: [457, 113, 589, 245], arc: "M457.0,113.0 A150,150 0 0 1 589.0,245.0", ic: [546.1, 155.9], dot: [585.7, 116.3], lead: 626,
    icon: <><path d="M12 3l9 5H3l9-5z" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18" /></>,
  },
  {
    right: true, y: 353.7, color: "#1A9E8F", from: "#4CC7B8", dark: "#11776B", pill: "#E3F5F2", list: "#13796D",
    g: [589, 279, 457, 411], arc: "M589.0,279.0 A150,150 0 0 1 457.0,411.0", ic: [546.1, 368.1], dot: [585.7, 407.7], lead: 626,
    icon: <><path d="M12 4v16M8 20h8M5 7h14" /><path d="M5 7l-3 6a3 3 0 0 0 6 0L5 7z" /><path d="M19 7l-3 6a3 3 0 0 0 6 0l-3-6z" /></>,
  },
  {
    right: false, y: 341.7, color: "#D99A00", from: "#F2C14A", dark: "#9A6D00", pill: "#FBF1DA", list: "#A87700",
    g: [423, 411, 291, 279], arc: "M423.0,411.0 A150,150 0 0 1 291.0,279.0", ic: [333.9, 368.1], dot: [294.3, 407.7], lead: 254,
    icon: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  },
  {
    right: false, y: 50.3, color: "#D9578A", from: "#EE8DB2", dark: "#B53A6B", pill: "#FBE6EE", list: "#C23F73",
    g: [291, 245, 423, 113], arc: "M291.0,245.0 A150,150 0 0 1 423.0,113.0", ic: [333.9, 155.9], dot: [294.3, 116.3], lead: 254,
    icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  },
];

const OFFERS = [
  { src: "db0d8a7c89e093a677c1341d2195fd1e.jpg", to: "#label", star: true },
  { src: "8e727c4f3f93d70e63a5cbb05573c7dc.png", to: "/benchmark", star: false },
  { src: "05b07886628005436632f9a305888556.jpg", to: "/conseil", star: false },
  { src: "9fae189e1e10de3198a8aa59cd963244.jpg", to: "/formations", star: false },
];

const EU_STARS: Array<[number, number]> = [
  [21, 10], [20.06, 13.5], [17.5, 16.06], [14, 17], [10.5, 16.06], [7.94, 13.5],
  [7, 10], [7.94, 6.5], [10.5, 3.94], [14, 3], [17.5, 3.94], [20.06, 6.5],
];

type Testimonial = { alt: string; q: string; name: string; role: string };
type Pillar = { name: string; lines: string[] };
type Offer = { title: string; text: string; cta: string; alt: string };

const Index = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  // Liens du menu vers /#label et /#offres.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id === "label" || id === "offres") document.getElementById(id)?.scrollIntoView();
  }, [location]);
  const html = (key: string) => ({ __html: t(key) });
  const list = <T,>(key: string) => t(key, { returnObjects: true }) as T[];

  const stats = list<{ n: string; l: string }>("v2.home.why.stats");
  const testimonials = list<Testimonial>("v2.home.testimonials");
  const pillars = list<Pillar>("v2.home.label.pillars");
  const checks = list<{ t: string; d: string }>("v2.home.label.checks");
  const subs = list<string>("v2.home.label.subs");
  const support = t("v2.home.label.support", { returnObjects: true }) as { t: string; d: string };
  const annabelle = testimonials.find((item) => item.name === "Annabelle Sadet");
  const offers = list<Offer>("v2.home.offers.items");
  const faqs = list<{ q: string; a: string }>("v2.home.faq.items");

  const testimonialGroup = (hidden: boolean) => (
    <div className="grp" aria-hidden={hidden || undefined}>
      {testimonials.map((item, i) => (
        <figure className="w2-tm" key={i}>
          <img
            src={img(TESTIMONIAL_IMAGES[i].src)}
            alt={item.alt}
            loading="lazy"
            style={{ objectPosition: TESTIMONIAL_IMAGES[i].pos }}
          />
          <figcaption>
            <span className="it q">{item.q}</span>
            <span className="who">
              <b>{item.name}</b>
              <br />
              {item.role}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );

  return (
    <div className="w2 w2-page">
      <Header />

      <section className="w2-hero">
        <div className="w2-hero-in">
          <p className="w2-eyebrow">{t("v2.home.eyebrow")}</p>
          <h1 className="w2-h1" dangerouslySetInnerHTML={html("v2.home.h1")} />
          <div className="w2-hero-btns">
            <Link className="btn b-white" to="/eligibilite">{t("v2.home.ctaTest")}</Link>
            <Link className="btn b-violet-l" to="/contact">{t("v2.home.ctaLabel")}</Link>
          </div>
          <p className="w2-hero-tag">
            <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true">
              <rect width="28" height="20" fill="#003399" />
              {EU_STARS.map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="1" fill="#FFCC00" />
              ))}
            </svg>
            <span>{t("v2.home.tagline")}</span>
          </p>
        </div>
      </section>

      <section id="preuves" className="w2-trust">
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 4 }}>
          <b style={{ fontSize: 15, letterSpacing: ".12em", textTransform: "uppercase", color: "#27276D" }}>
            {t("v2.home.trust.title")}
          </b>
          <span style={{ fontSize: 14, color: "#5A5555" }}>{t("v2.home.trust.sub")}</span>
        </div>
        <div className="wel-logos">
          <div className="lt">
            {LOGOS.map((logo) => (
              <img key={logo.src} src={img(logo.src)} alt={logo.alt} style={{ height: logo.h }} />
            ))}
            {LOGOS.map((logo) => (
              <img key={`dup-${logo.src}`} className="dup" aria-hidden="true" src={img(logo.src)} alt="" style={{ height: logo.h }} />
            ))}
          </div>
        </div>
        <div className="w2-seen">
          <span style={{ fontSize: 14, color: "#5A5555" }}>{t("v2.home.trust.seenIn")}</span>
          <img src={img("eff5857052f9ffa173e24373e6f51154.png")} alt="Ouest-France" />
          <img src={img("117913c3669ccc08f335c92a7b35e03e.png")} alt="Le Parisien" />
        </div>
      </section>

      <section className="w2-why">
        <div className="w2-cw w2-why-top">
          <div className="st">{t("v2.home.why.st")}</div>
          <h2 className="w2-h2" dangerouslySetInnerHTML={html("v2.home.why.h2")} />
          <p style={{ margin: 0, fontSize: 17, color: "#5A5555" }}>{t("v2.home.why.intro")}</p>
          <div className="w2-stats">
            {stats.map((stat, i) => (
              <div className="w2-stat" key={i}>
                <span className="it n">{stat.n}</span>
                <span className="l">{stat.l}</span>
              </div>
            ))}
          </div>
          <p style={{ margin: "-6px 0 0", fontSize: 13.5, color: "#7A7474" }}>{t("v2.home.why.note")}</p>
        </div>
        <div className="w2-cw" style={{ marginTop: 24, marginBottom: -20 }}>
          <h2 className="w2-h2 s" dangerouslySetInnerHTML={html("v2.home.why.passedH2")} />
        </div>
        <div className="wel-mq">
          <div className="track">
            {testimonialGroup(false)}
            {testimonialGroup(true)}
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <Link
            to="/entreprises-labellisees"
            style={{ fontWeight: 700, fontSize: 16, color: "#4141B5", textDecoration: "underline", textUnderlineOffset: 4 }}
          >
            {t("v2.home.why.seeLabeled")}
          </Link>
        </div>
      </section>

      <section id="label" className="w2-label">
        <div className="st">{t("v2.home.label.st")}</div>
        <h2 className="w2-h2 l" dangerouslySetInnerHTML={html("v2.home.label.h2")} />
        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          <div className="w2-ref">
            <div style={{ width: "100%", maxWidth: 860, margin: "0 auto" }}>
              <div className="w2-ref-fig">
                <svg
                  viewBox="0 0 880 520"
                  role="img"
                  aria-label={t("v2.home.label.svgAria")}
                  style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
                >
                  <defs>
                    <radialGradient id="rgl" cx="50%" cy="50%" r="50%">
                      <stop offset="0" stopColor="#FFFFFF" stopOpacity=".95" />
                      <stop offset=".7" stopColor="#FFFFFF" stopOpacity=".35" />
                      <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                    </radialGradient>
                    <filter id="rsh" x="-40%" y="-40%" width="180%" height="180%">
                      <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#27276D" floodOpacity=".16" />
                    </filter>
                    <filter id="rsh2" x="-60%" y="-60%" width="220%" height="220%">
                      <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#27276D" floodOpacity=".18" />
                    </filter>
                    {PILLARS.map((p, i) => (
                      <linearGradient key={i} id={`rg${i + 1}`} gradientUnits="userSpaceOnUse" x1={p.g[0]} y1={p.g[1]} x2={p.g[2]} y2={p.g[3]}>
                        <stop offset="0" stopColor={p.from} />
                        <stop offset="1" stopColor={p.color} />
                      </linearGradient>
                    ))}
                  </defs>
                  <circle cx="440" cy="262" r="232" fill="url(#rgl)" />
                  <circle cx="440" cy="262" r="206" fill="none" stroke="#CFC8F2" strokeWidth="1.2" strokeDasharray="2 7" strokeLinecap="round" />
                  <circle cx="440" cy="262" r="150" fill="none" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="30" />
                  <circle cx="440" cy="262" r="116" fill="none" stroke="#E2DCF7" strokeWidth="1" />
                  {PILLARS.map((p, i) => (
                    <g key={i}>
                      <path d={p.arc} fill="none" stroke={`url(#rg${i + 1})`} strokeWidth="16" strokeLinecap="round" />
                      <circle cx={p.ic[0]} cy={p.ic[1]} r="24" fill="#FFFFFF" stroke={p.color} strokeWidth="2" filter="url(#rsh2)" />
                      <g transform={`translate(${p.ic[0] - 11},${p.ic[1] - 11}) scale(.92)`} fill="none" stroke={p.dark} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        {p.icon}
                      </g>
                      <path d={`M${p.dot[0]},${p.dot[1]} L${p.lead},${p.dot[1]}`} stroke={p.color} strokeWidth="1.5" strokeOpacity=".55" />
                      <circle cx={p.dot[0]} cy={p.dot[1]} r="5" fill="#FFFFFF" stroke={p.color} strokeWidth="2.5" />
                    </g>
                  ))}
                  <circle cx="440" cy="262" r="96" fill="#FFFFFF" filter="url(#rsh)" />
                  <circle cx="440" cy="262" r="84" fill="none" stroke="#EFEBFC" strokeWidth="1.2" />
                  <text x="440" y="312" textAnchor="middle" fontFamily="Rethink Sans, sans-serif" fontSize="10.5" fontWeight="700" letterSpacing="2.4" fill="#8A8484">
                    {t("v2.home.label.center").toLocaleUpperCase(i18n.language)}
                  </text>
                  {PILLARS.map((p, i) => {
                    const lines = pillars[i]?.lines ?? [];
                    const x = p.right ? 640 : 240;
                    const anchor = p.right ? "start" : "end";
                    return (
                      <g key={i} className="pl">
                        <rect x={p.right ? 640 : 166} y={p.y} width="74" height="22" rx="11" fill={p.pill} />
                        <text x={p.right ? 677 : 203} y={p.y + 15} textAnchor="middle" fontFamily="Rethink Sans, sans-serif" fontSize="11.5" fontWeight="700" letterSpacing="1.6" fill={p.dark}>
                          {t("v2.home.label.pillarWord")} {i + 1}
                        </text>
                        <text x={x} y={p.y + 46} textAnchor={anchor} fontFamily="Rethink Sans, sans-serif" fontSize="20" fontWeight="600" fill="#27276D">
                          {lines.map((line, j) => (
                            <tspan key={j} x={x} dy={j === 0 ? 0 : 25}>{line}</tspan>
                          ))}
                        </text>
                        <text x={x} y={p.y + 73 + 25 * Math.max(lines.length - 1, 0)} textAnchor={anchor} fontFamily="Rethink Sans, sans-serif" fontSize="14.5" fill="#5A5555">
                          {subs[i]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <img
                  src={img("a4d0e04846dfe271625d64bf64d48d93.png")}
                  alt="WEL"
                  style={{ position: "absolute", left: "50%", top: "47.5%", width: "14.5%", height: "auto", transform: "translate(-50%, -50%)", display: "block" }}
                />
              </div>
            </div>
            <ol className="wel-pil-m">
              {pillars.map((pillar, i) => (
                <li key={i}>
                  <span className="num" style={{ background: PILLARS[i].list }}>{i + 1}</span>
                  <span className="nm">{pillar.name}</span>
                </li>
              ))}
            </ol>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center", textAlign: "center" }}>
            <p
              className="w2-label-intro"
              style={{ margin: 0, maxWidth: 760, fontSize: 18, lineHeight: 1.5 }}
              dangerouslySetInnerHTML={html("v2.home.label.intro")}
            />
            <div className="w2-checks">
              {[checks[0], support, checks[1]].map((check, i) => (
                <div key={i}>
                  <span className="ck">✓</span>
                  <span className="tx">
                    <b>{check?.t}</b>
                    <br />
                    {check?.d}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <Link className="btn b-violet" to="/contact">{t("v2.home.label.cta")}</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="offres" className="wel-off">
        <div className="wel-off-in">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="st">{t("v2.home.offers.st")}</div>
            <h2 className="w2-h2" dangerouslySetInnerHTML={html("v2.home.offers.h2")} />
          </div>
          <div className="w2-offers">
            {offers.map((offer, i) => (
              <article className={`w2-offer${OFFERS[i].star ? " star" : ""}`} key={i}>
                <img src={img(OFFERS[i].src)} alt={offer.alt} loading="lazy" />
                {OFFERS[i].star && <span className="badge">{t("v2.home.offers.badge")}</span>}
                <div className="body">
                  <h3>{offer.title}</h3>
                  <p>{offer.text}</p>
                  {OFFERS[i].to.startsWith("#") ? (
                    <a className="go" href={OFFERS[i].to}>{offer.cta}</a>
                  ) : (
                    <Link className="go" to={OFFERS[i].to}>{offer.cta}</Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w2-video">
        <div className="w2-video-head">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="st">{t("v2.home.video.st")}</div>
            <h2 className="w2-h2" dangerouslySetInnerHTML={html("v2.home.video.h2")} />
          </div>
          <p dangerouslySetInnerHTML={html("v2.home.video.intro")} />
        </div>
        <div className="w2-video-frame">
          <video controls preload="metadata" playsInline poster={img("4d67e3c0113e21d9c5fd3316d8f81e22.jpg")}>
            <source src={img("4121b0c137795d0207dc5c77be4ef338.mp4")} type="video/mp4" />
          </video>
        </div>
        <blockquote className="w2-bq">
          <p className="it">{t("v2.home.video.quote")}</p>
          <span className="who">
            <img src={img("35d82c472928f2c8f3ceca38c156af9f.jpg")} alt="" />
            <span>
              <b>{annabelle?.name}</b>
              <br />
              {annabelle?.role}
            </span>
          </span>
        </blockquote>
      </section>

      <section className="w2-faq">
        <div className="st">{t("v2.home.faq.st")}</div>
        {faqs.map((faq, i) => (
          <details key={i}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className="w2-cta">
        <div className="w2-cta-box">
          <h2 className="w2-h2 c" dangerouslySetInnerHTML={html("v2.home.cta.h2")} />
          <div className="w2-cta-btns">
            <Link className="btn b-white-v" to="/eligibilite">{t("v2.home.cta.btn1")}</Link>
            <Link className="btn b-ghost" to="/contact">{t("v2.home.cta.btn2")}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
