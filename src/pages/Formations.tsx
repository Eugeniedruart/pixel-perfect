import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FormationCard, TestedSection, type CardText } from "@/components/v2/FormationCard";

type Ref = { slug: string; img: string; conf?: boolean };

const PHARES: Ref[] = [
  { slug: "sexisme-ordinaire", img: "63390b651ba99350cbf7521d86cb8aaf.jpg", conf: true },
  { slug: "referent-harcelement", img: "db24350929268b6bcc50a38f79cbf199.jpg" },
  { slug: "handicaps-invisibles-sante-mentale", img: "fc34a1c97dbfc6d867b85cc68e2f8e09.jpg", conf: true },
  { slug: "leadership-au-feminin", img: "5f9fc001d927581c27f06ae4d9235192.jpg", conf: true },
  { slug: "biais-inconscients", img: "e4e009701f5d27747b75454b3c0ec0c8.jpg", conf: true },
  { slug: "place-des-hommes", img: "e9ab008a04c50a4689db305767488658.jpg", conf: true },
];

const GROUPS: { id: string; padding: string; cards: Ref[] }[] = [
  {
    id: "sexisme",
    padding: "48px 24px 0",
    cards: [
      { slug: "cartes-sur-table", img: "b338d2ae0bca18ed6446e5db218642b0.jpg" },
      { slug: "quiz-buzzer", img: "2a4e160dedbbad633f85dcd7466036bf.jpg" },
      { slug: "cartes-a-gratter", img: "92b9e97591a545acd9d7305743e50a32.jpg" },
      { slug: "oser-ou-ne-pas-oser", img: "664bd455aa0d986d2dbef3fdc1ee5884.jpg" },
      { slug: "escape-game", img: "ab822330ff5e957bbf86cf2997e94ba8.jpg" },
      { slug: "theatre-forum", img: "bd2faed4cb3848b6ffd6092b123cce63.jpg" },
    ],
  },
  {
    id: "sante",
    padding: "64px 24px 0",
    cards: [
      { slug: "sante-des-femmes", img: "bb5fa843a34050c88395f399f68f16ff.jpg", conf: true },
      { slug: "jeu-handicaps-invisibles", img: "6c1097dddfddf234227096abecff0809.jpg" },
      { slug: "duerp-genre", img: "ee3ae74caef50cd2af4e2a4611a07ef1.jpg" },
    ],
  },
  {
    id: "parentalite",
    padding: "64px 24px 0",
    cards: [
      { slug: "parentalite", img: "30bda49ddb6eccfa9dfe842641171189.jpg", conf: true },
      { slug: "equilibre-des-temps-de-vie", img: "6ac7de6494e089749ae0e680757c021b.jpg", conf: true },
    ],
  },
  {
    id: "carrieres",
    padding: "64px 24px 0",
    cards: [{ slug: "autonomie-financiere", img: "394d3239c68cda3e93bb951f3d3e2204.jpg", conf: true }],
  },
];

const ALL_IDS = ["toutes", ...GROUPS.map((g) => g.id)];

type GroupText = { h2: string; pil: string; p?: string; cards: CardText[] };

const Formations = () => {
  const { t } = useTranslation();
  const { hash } = useLocation();
  const [open, setOpen] = useState(false);
  const k = (key: string) => `v2.formations.${key}`;
  const html = (key: string) => ({ __html: t(k(key)) });
  const arr = <T,>(key: string) => t(k(key), { returnObjects: true }) as T[];

  const formats = arr<{ b: string; s: string; badge?: string }>("formats");
  const phares = arr<CardText>("phares.cards");
  const groups = arr<GroupText>("groups");
  const program = t("v2.shared.program");
  const alsoConf = t("v2.shared.alsoConf");

  // Un lien direct vers une rubrique repliée (ex. /formations#sante) ouvre la liste.
  useEffect(() => {
    if (ALL_IDS.includes(hash.slice(1))) setOpen(true);
  }, [hash]);
  useEffect(() => {
    const id = hash.slice(1);
    if (open && ALL_IDS.includes(id)) document.getElementById(id)?.scrollIntoView();
    // On ne défile qu'à l'arrivée sur l'ancre, pas à chaque ouverture manuelle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, open && ALL_IDS.includes(hash.slice(1))]);

  const renderCards = (refs: Ref[], texts: CardText[]) =>
    refs.map((ref, i) => (
      <FormationCard key={ref.slug} card={texts[i]} img={ref.img} to={`/formations/${ref.slug}`} more={program} badge={ref.conf ? alsoConf : undefined} />
    ));

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "48px 24px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="st">{t(k("st"))}</div>
        <h1 className="h1p" style={{ fontSize: 56, maxWidth: 900 }} dangerouslySetInnerHTML={html("h1")} />
        <p className="lead" style={{ maxWidth: 760 }}>{t(k("lead"))}</p>
        <div className="g4" style={{ gap: 12, marginTop: 8 }}>
          {formats.map((f) => (
            <div key={f.b} style={{ background: "#FFFFFF", borderRadius: 16, padding: "16px 18px", boxShadow: "0 6px 20px rgba(54,50,50,.08)", display: "flex", flexDirection: "column", gap: 4 }}>
              {f.badge ? (
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <b style={{ fontSize: 20, color: "#27276D" }}>{f.b}</b>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", padding: "3px 9px", borderRadius: 999, background: "#6666D9", color: "#FFFFFF" }}>{f.badge}</span>
                </span>
              ) : (
                <b style={{ fontSize: 20, color: "#27276D" }}>{f.b}</b>
              )}
              <span style={{ fontSize: 14, color: "#5A5555" }}>{f.s}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="phares" className="w2-sec" style={{ padding: "48px 24px 0", display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="sec-head">
          <h2 className="h2p b" style={{ fontSize: 36 }} dangerouslySetInnerHTML={html("phares.h2")} />
          <span className="pil">{t(k("phares.pil"))}</span>
        </div>
        <p style={{ margin: 0, fontSize: 17, maxWidth: 760 }}>{t(k("phares.p"))}</p>
        <div className="fgrid">{renderCards(PHARES, phares)}</div>
      </section>

      <div id="toutes" className="w2-sec" style={{ padding: "0 24px" }}>
        <button type="button" className="fall-toggle" aria-expanded={open} aria-controls="toutes-liste" onClick={() => setOpen((v) => !v)}>
          <span style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 30, fontWeight: 500 }} dangerouslySetInnerHTML={html("all.title")} />
            <span style={{ fontSize: 16, color: "#EAE6FC" }}>{t(k("all.sub"))}</span>
          </span>
          <span className="fall-pill">{t(k("all.btn"))}</span>
        </button>
      </div>
      <div id="toutes-liste" hidden={!open}>
        {GROUPS.map((group, i) => (
          <section key={group.id} id={group.id} className="w2-sec" style={{ padding: group.padding, display: "flex", flexDirection: "column", gap: 20 }}>
            <div className="sec-head">
              <h2 className="h2p b" style={{ fontSize: 36 }}>{groups[i].h2}</h2>
              <span className="pil">{groups[i].pil}</span>
            </div>
            {groups[i].p && <p style={{ margin: 0, fontSize: 17, maxWidth: 760 }}>{groups[i].p}</p>}
            <div className="fgrid">{renderCards(group.cards, groups[i].cards)}</div>
          </section>
        ))}
      </div>

      <TestedSection padding="64px 24px 0" />

      <section className="w2-sec" style={{ padding: "64px 24px" }}>
        <div className="cta48">
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
            <h2 className="h2p b" style={{ fontSize: 34 }} dangerouslySetInnerHTML={html("cta.h2")} />
            <p style={{ margin: 0, fontSize: 17 }}>{t(k("cta.p"))}</p>
            <p style={{ margin: 0, fontSize: 14, color: "#EAE6FC" }}>{t("v2.shared.budget")}</p>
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

export default Formations;
