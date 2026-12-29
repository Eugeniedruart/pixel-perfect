import { Link } from "react-router-dom";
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

const PILLARS = [
  { cx: 427.6, cy: 142.4, color: "#6666D9", x: 470, anchor: "start" as const, y: 76, list: "#6666D9" },
  { cx: 427.6, cy: 337.6, color: "#4141B5", x: 470, anchor: "start" as const, y: 364, list: "#4141B5" },
  { cx: 232.4, cy: 337.6, color: "#27276D", x: 190, anchor: "end" as const, y: 364, list: "#27276D" },
  { cx: 232.4, cy: 142.4, color: "#8C8CE3", x: 190, anchor: "end" as const, y: 53, list: "#6A6ACF" },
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
  const { t } = useTranslation();
  const html = (key: string) => ({ __html: t(key) });
  const list = <T,>(key: string) => t(key, { returnObjects: true }) as T[];

  const stats = list<{ n: string; l: string }>("v2.home.why.stats");
  const testimonials = list<Testimonial>("v2.home.testimonials");
  const pillars = list<Pillar>("v2.home.label.pillars");
  const checks = list<{ t: string; d: string }>("v2.home.label.checks");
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
              <svg
                viewBox="0 0 660 490"
                role="img"
                aria-label={t("v2.home.label.svgAria")}
                style={{ width: "100%", height: "auto", display: "block", overflow: "visible" }}
              >
                <defs>
                  <linearGradient id="wg0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8A8AF0" /><stop offset="1" stopColor="#6666D9" /></linearGradient>
                  <linearGradient id="wg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5A5AD0" /><stop offset="1" stopColor="#4141B5" /></linearGradient>
                  <linearGradient id="wg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3B3B95" /><stop offset="1" stopColor="#27276D" /></linearGradient>
                  <linearGradient id="wg3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B4B4F2" /><stop offset="1" stopColor="#8C8CE3" /></linearGradient>
                  <filter id="wsh" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="6" stdDeviation="9" floodColor="#27276D" floodOpacity=".18" />
                  </filter>
                </defs>
                <circle cx="330" cy="240" r="172.0" fill="none" stroke="#E4DFF5" strokeWidth="1.5" />
                <circle cx="330" cy="240" r="108.0" fill="none" stroke="#E4DFF5" strokeWidth="1.5" />
                <path d="M334.8,102.1 A138,138 0 0 1 467.9,235.2" fill="none" stroke="url(#wg0)" strokeWidth="40" />
                <path d="M467.9,244.8 A138,138 0 0 1 334.8,377.9" fill="none" stroke="url(#wg1)" strokeWidth="40" />
                <path d="M325.2,377.9 A138,138 0 0 1 192.1,244.8" fill="none" stroke="url(#wg2)" strokeWidth="40" />
                <path d="M192.1,235.2 A138,138 0 0 1 325.2,102.1" fill="none" stroke="url(#wg3)" strokeWidth="40" />
                {PILLARS.map((p, i) => (
                  <g key={i}>
                    <circle cx={p.cx} cy={p.cy} r="15" fill="#FFFFFF" />
                    <text x={p.cx} y={p.cy + 6} textAnchor="middle" fontFamily="Rethink Sans, sans-serif" fontSize="15" fontWeight="700" fill={p.color}>
                      {i + 1}
                    </text>
                    <text className="pl" x={p.x} y={p.y} textAnchor={p.anchor} fontFamily="Rethink Sans, sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="2" fill="#6666D9">
                      {t("v2.home.label.pillarWord")} {i + 1}
                    </text>
                    <text className="pl" x={p.x} y={p.y + 24} textAnchor={p.anchor} fontFamily="Rethink Sans, sans-serif" fontSize="19" fontWeight="600" fill="#27276D">
                      {(pillars[i]?.lines ?? []).map((line, j) => (
                        <tspan key={j} x={p.x} dy={j === 0 ? 0 : 23}>{line}</tspan>
                      ))}
                    </text>
                  </g>
                ))}
                <circle cx="330" cy="240" r="96.0" fill="#FFFFFF" filter="url(#wsh)" />
                <text x="330" y="244" textAnchor="middle" fontFamily="Rethink Sans, sans-serif" fontSize="40" fontWeight="700" fill="#6666D9">WEL</text>
                <text x="330" y="270" textAnchor="middle" fontFamily="Libre Baskerville, Georgia, serif" fontStyle="italic" fontSize="15" fill="#27276D">
                  {t("v2.home.label.center")}
                </text>
              </svg>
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
              {checks.map((check, i) => (
                <div key={i}>
                  <span className="ck">✓</span>
                  <span className="tx">
                    <b>{check.t}</b>
                    <br />
                    {check.d}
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

      <section className="wel-off">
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
          <span dangerouslySetInnerHTML={html("v2.home.video.author")} />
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
