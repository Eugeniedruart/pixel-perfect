import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FormationCard, TestedSection, type CardText } from "@/components/v2/FormationCard";

// ask: true → « Demander cette conférence → » ; sinon « En savoir plus → ».
const THEMES: { slug: string; img: string; ask?: boolean }[] = [
  { slug: "sexisme-ordinaire", img: "63390b651ba99350cbf7521d86cb8aaf.jpg", ask: true },
  { slug: "sante-des-femmes", img: "bb5fa843a34050c88395f399f68f16ff.jpg" },
  { slug: "handicaps-invisibles-sante-mentale", img: "fc34a1c97dbfc6d867b85cc68e2f8e09.jpg", ask: true },
  { slug: "parentalite", img: "30bda49ddb6eccfa9dfe842641171189.jpg" },
  { slug: "equilibre-des-temps-de-vie", img: "6ac7de6494e089749ae0e680757c021b.jpg" },
  { slug: "leadership-au-feminin", img: "5f9fc001d927581c27f06ae4d9235192.jpg", ask: true },
  { slug: "place-des-hommes", img: "e9ab008a04c50a4689db305767488658.jpg", ask: true },
  { slug: "biais-inconscients", img: "e4e009701f5d27747b75454b3c0ec0c8.jpg", ask: true },
  { slug: "autonomie-financiere", img: "394d3239c68cda3e93bb951f3d3e2204.jpg" },
];

const EX_LOGOS = [
  { img: "bda034cb61df545907038bc191980291.png", h: 48 },
  { img: "de7a673f8580c174968400e5cc753441.png", h: 40 },
  { img: "cc21c29829fbdfb570de85425538907a.png", h: 48 },
  { img: "c3e3c8af35a8626eb3e9af62c30ea8ef.png", h: 48 },
];

const shadow = "0 6px 20px rgba(54,50,50,.12)";
const feat: CSSProperties = { background: "#FFFFFF", borderRadius: 16, padding: 20, boxShadow: "0 6px 20px rgba(54,50,50,.08)", display: "flex", flexDirection: "column", gap: 6 };
const pressLogo: CSSProperties = { height: 30, width: "auto", display: "block" };

const Conferences = () => {
  const { t } = useTranslation();
  const k = (key: string) => `v2.conferences.${key}`;
  const html = (key: string) => ({ __html: t(k(key)) });
  const arr = <T,>(key: string) => t(k(key), { returnObjects: true }) as T[];

  const feats = arr<{ b: string; s: string }>("feats");
  const examples = arr<{ alt: string; org: string; title: string; meta: string }>("ex.items");
  const themes = arr<CardText>("themes.cards");
  const participation = arr<string>("part.items");
  const practical = arr<string>("practical.rows");

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "40px 24px 24px", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
        <div style={{ flex: "999 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="st">{t(k("st"))}</div>
          <h1 className="h1p" style={{ fontSize: 56 }} dangerouslySetInnerHTML={html("h1")} />
          <p className="lead" style={{ maxWidth: 640 }}>{t(k("lead"))}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="btn b-violet" to="/contact">{t(k("btn1"))}</Link>
            <Link className="btn" to="/contact" style={{ background: "#FFFFFF", color: "#4141B5", border: "1.5px solid #4141B5" }}>{t(k("btn2"))}</Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 14, color: "#5A5555" }}>{t(k("seenIn"))}</span>
            <img src="/v2/eff5857052f9ffa173e24373e6f51154.png" alt="Ouest-France" style={pressLogo} />
            <img src="/v2/117913c3669ccc08f335c92a7b35e03e.png" alt="Le Parisien" style={pressLogo} />
          </div>
        </div>
        <img src="/v2/bff64d66d59ae7f217414940a3148a78.jpg" alt={t(k("heroAlt"))} style={{ flex: "1 1 300px", maxWidth: 380, width: "100%", aspectRatio: "3 / 4", objectFit: "cover", objectPosition: "50% 25%", borderRadius: 24, boxShadow: shadow }} />
      </section>

      <section className="w2-sec" style={{ padding: "24px 24px 0" }}>
        <div className="g4 m1" style={{ gap: 16 }}>
          {feats.map((f) => (
            <div key={f.b} style={feat}>
              <b style={{ fontSize: 18, color: "#27276D" }}>{f.b}</b>
              <span style={{ fontSize: 15, color: "#5A5555" }}>{f.s}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "72px 24px 0", display: "flex", flexDirection: "column", gap: 24 }}>
        <div className="st">{t(k("ex.st"))}</div>
        <h2 className="h2p a" style={{ fontSize: 44, lineHeight: 1.1 }} dangerouslySetInnerHTML={html("ex.h2")} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
          <img src="/v2/9fae189e1e10de3198a8aa59cd963244.jpg" alt={t(k("ex.imgAlt"))} loading="lazy" style={{ flex: "1 1 340px", maxWidth: 460, width: "100%", height: "auto", alignSelf: "stretch", objectFit: "cover", objectPosition: "50% 50%", borderRadius: 24, boxShadow: shadow, minHeight: 320 }} />
          <div className="g2" style={{ flex: "999 1 560px", minWidth: 0, gap: 16 }}>
            {examples.map((ex, i) => (
              <div key={ex.org} className="wcard" style={{ borderRadius: 20, padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                <img src={`/v2/${EX_LOGOS[i].img}`} alt={ex.alt} loading="lazy" style={{ height: EX_LOGOS[i].h, width: "auto", maxWidth: 160, objectFit: "contain", alignSelf: "flex-start" }} />
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#4141B5" }}>{ex.org}</span>
                <b style={{ fontSize: 17, lineHeight: 1.3 }}>{ex.title}</b>
                <span style={{ fontSize: 14, color: "#5A5555" }}>{ex.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "72px 24px 0", display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="st">{t(k("themes.st"))}</div>
        <h2 className="h2p a" style={{ fontSize: 44, lineHeight: 1.1 }} dangerouslySetInnerHTML={html("themes.h2")} />
        <p style={{ margin: 0, fontSize: 18, maxWidth: 760 }}>{t(k("themes.p"))}</p>
        <div className="fgrid">
          {THEMES.map((theme, i) => (
            <FormationCard key={theme.slug} card={themes[i]} img={theme.img} to={`/formations/${theme.slug}`} more={t(k(theme.ask ? "themes.ask" : "themes.more"))} />
          ))}
          <div className="fcard" style={{ background: "#27276D", color: "#FFFFFF" }}>
            <span className="tag" style={{ background: "#FFFFFF" }}>{t(k("themes.custom.tag"))}</span>
            <h3 style={{ color: "#FFFFFF" }}>{t(k("themes.custom.title"))}</h3>
            <p style={{ color: "#FFFFFF" }}>{t(k("themes.custom.desc"))}</p>
            <Link className="w2-a" to="/contact" style={{ marginTop: "auto", color: "#FFFFFF", fontWeight: 700 }}>{t(k("themes.custom.cta"))}</Link>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "72px 24px 0", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "stretch" }}>
        <div className="wcard cb" style={{ flex: "1 1 520px", borderRadius: 24, padding: 32, display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
          <h2 className="h2p" style={{ fontSize: 28 }}>{t(k("part.h2"))}</h2>
          <ul className="ul" style={{ gap: 8, fontSize: 16.5 }}>
            {participation.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="cb" style={{ flex: "1 1 420px", background: "#EAE6FC", borderRadius: 24, padding: 32, display: "flex", flexDirection: "column", gap: 12, color: "#27276D", minWidth: 0 }}>
          <h2 className="h2p" style={{ fontSize: 28 }}>{t(k("practical.h2"))}</h2>
          {practical.map((row, i) => <p key={i} style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: row }} />)}
          <p style={{ margin: 0, paddingTop: 10, borderTop: "1px solid #FFFFFF" }}>
            <b>{t(k("practical.lastLabel"))}</b>
            {t(k("practical.lastPre"))}
            <Link className="w2-a" to="/formations">{t(k("practical.lastLink"))}</Link>
            {t(k("practical.lastPost"))}
          </p>
        </div>
      </section>

      <TestedSection padding="72px 24px 0" />

      <section className="w2-sec" style={{ padding: "72px 24px" }}>
        <div className="cta48">
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
            <h2 className="h2p b" style={{ fontSize: 34 }} dangerouslySetInnerHTML={html("cta.h2")} />
            <p style={{ margin: 0, fontSize: 17 }}>{t(k("cta.p"))}</p>
            <p style={{ margin: 0, fontSize: 14, color: "#EAE6FC" }}>{t("v2.shared.budget")}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <Link className="btn b-white-v" to="/contact">{t(k("cta.btn1"))}</Link>
            <Link className="btn b-ghost" to="/formations">{t(k("cta.btn2"))}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Conferences;
