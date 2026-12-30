import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FORMATION_IMG, FORMATION_PAGES } from "@/lib/formations";
import { v2img } from "@/lib/v2img";
import Carousel from "@/components/v2/Carousel";

type Page = {
  crumb: string;
  tag: string;
  h1: string;
  lead: string;
  formats: { b: string; d: string }[];
  presentation?: string;
  objectives: string[];
  program: { t: string; d: string }[];
  pillar: string;
  publics: string;
  conf?: string;
  note?: string;
  /** Variantes propres à une page (jeux) ; sinon les textes communs s'appliquent. */
  ask?: string;
  objIntro?: string;
  programTitle?: string;
  extraTitle?: string;
  extraItems?: string[];
  brief?: { b: string; d: string }[];
  questionH2?: string;
  relatedTags?: Record<string, string>;
  relatedMeta?: Record<string, string>;
};

const chip = { padding: "10px 16px", background: "#FFFFFF", borderRadius: 12, boxShadow: "0 6px 20px rgba(54,50,50,.08)", fontSize: 15 } as const;
const outline = { background: "#FFFFFF", color: "#4141B5", border: "1.5px solid #4141B5" } as const;

/** Gabarit commun des pages détail /formations/<slug>. */
const FormationLayout = ({ slug }: { slug: string }) => {
  const { t } = useTranslation();
  const c = (key: string) => t(`v2.formationPages.common.${key}`);
  const page = t(`v2.formationPages.items.${slug}`, { returnObjects: true }) as Page;
  const participate = t("v2.formationPages.common.participateItems", { returnObjects: true }) as string[];
  const { group, related } = FORMATION_PAGES[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="w2 w2-page" style={{ background: "linear-gradient(180deg, #FFF6ED 0%, #FFFFFF 35%)" }}>
      <Header />

      <div className="w2-sec crumb" style={{ padding: "8px 24px 0" }}>
        <Link to="/formations">{c("crumb")}</Link> › <Link to={`/formations#${group}`}>{page.crumb}</Link>
      </div>

      <section className="w2-sec" style={{ padding: "24px 24px 0", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
        <div style={{ flex: "1 1 520px", maxWidth: 900, minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
          <span className="tag">{page.tag}</span>
          <h1 className="h1a" style={{ fontSize: 48, lineHeight: 1.1, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: page.h1 }} />
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5 }}>{page.lead}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {page.formats.map((f, i) => <span key={i} style={chip}><b>{f.b}</b> · {f.d}</span>)}
          </div>
          <div className="btns">
            <Link className="btn b-violet" to="/contact">{page.ask ?? c("ask")}</Link>
            <Link className="btn" to="/contact" style={outline}>{c("book")}</Link>
          </div>
        </div>
      </section>

      <section className="w2-sec" style={{ padding: "48px 24px 0", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
        <div style={{ flex: "999 1 600px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
          {page.presentation && (
            <div className="fbox"><h2>{c("presentation")}</h2><p>{page.presentation}</p></div>
          )}
          <div className="fbox">
            <h2>{c("objectives")}</h2>
            <p style={{ fontSize: 15, color: "#5A5555" }}>{page.objIntro ?? c("objIntro")}</p>
            <ul className="chk">{page.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
          <div className="fbox">
            <h2>{page.programTitle ?? c("program")}</h2>
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 18 }}>
              {page.program.map((step, i) => (
                <li key={i} style={{ display: "flex", gap: 16 }}>
                  <span className="it" style={{ flex: "none", width: 36, fontSize: 34, lineHeight: 1, color: "#6666D9" }}>{i + 1}</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <b style={{ fontSize: 18 }}>{step.t}</b>
                    <span style={{ fontSize: 16 }}>{step.d}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="fbox">
            <h2>{page.extraTitle ?? c("participate")}</h2>
            <ul className="chk">{(page.extraItems ?? participate).map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div style={{ background: "#6666D9", color: "#FFFFFF", borderRadius: 24, padding: "28px 32px", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
            <p style={{ margin: 0, fontSize: 17, flex: "1 1 420px", minWidth: 0 }} dangerouslySetInnerHTML={{ __html: page.pillar }} />
            <Link className="btn b-white-v" to="/">{c("label")}</Link>
          </div>
        </div>

        <aside className="cb" style={{ flex: "1 1 320px", background: "#EAE6FC", borderRadius: 24, padding: 28, display: "flex", flexDirection: "column", gap: 14, color: "#27276D" }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{c("brief")}</h2>
          <p style={{ margin: 0 }}><b>{c("publics")}</b> {page.publics}</p>
          {page.brief
            ? page.brief.map((row, i) => <p key={i} style={{ margin: 0 }}><b>{row.b}</b> {row.d}</p>)
            : (
              <>
                {page.formats.map((f, i) => <p key={i} style={{ margin: 0 }}><b>{f.b} :</b> {f.d}</p>)}
                {page.conf && <p style={{ margin: 0 }}><b>{c("alsoConf")}</b> {page.conf}</p>}
                <p style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: c("place") }} />
              </>
            )}
          <p style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: c("price") }} />
          <p style={{ margin: 0 }}>{c("custom")}</p>
          {page.note && <p style={{ margin: 0, paddingTop: 10, borderTop: "1px solid #FFFFFF" }}>{page.note}</p>}
          <Link className="btn b-violet" to="/contact" style={{ marginTop: 6 }}>{page.ask ?? c("ask")}</Link>
        </aside>
      </section>

      <section className="w2-sec sp" style={{ padding: "64px 24px 0", display: "flex", flexDirection: "column", gap: 20 }}>
        <h2 className="h2p b" style={{ fontSize: 32 }}>{c("related")}</h2>
        <Carousel className="g3" style={{ gap: 20 }}>
          {related.map((s) => (
            <Link key={s} to={`/formations/${s}`} className="wcard" style={{ textDecoration: "none", color: "#363232", borderRadius: 24, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <img {...v2img(FORMATION_IMG[s], "(max-width: 640px) 85vw, (max-width: 900px) 50vw, 400px")} alt="" loading="lazy" width={640} height={360} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover" }} />
              <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="tag">{page.relatedTags?.[s] ?? t(`v2.formationPages.cards.${s}.tag`)}</span>
                <b style={{ fontSize: 19 }}>{t(`v2.formationPages.cards.${s}.title`)}</b>
                <span style={{ fontSize: 14, color: "#5A5555" }}>{page.relatedMeta?.[s] ?? t(`v2.formationPages.cards.${s}.meta`)}</span>
              </div>
            </Link>
          ))}
        </Carousel>
      </section>

      <section className="w2-sec sp spb" style={{ padding: "64px 24px" }}>
        <div style={{ background: "#27276D", borderRadius: 24, padding: "44px 40px", color: "#FFFFFF", display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: "1 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
            <h2 className="h2p b" style={{ fontSize: 30 }}>{page.questionH2 ?? c("questionH2")}</h2>
            <p style={{ margin: 0, fontSize: 16, color: "#EAE6FC" }}>{c("questionP")}</p>
          </div>
          <Link className="btn" to="/contact" style={{ background: "#FFFFFF", color: "#27276D" }}>{c("book")}</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FormationLayout;
