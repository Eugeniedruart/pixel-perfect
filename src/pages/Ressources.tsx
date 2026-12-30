import { useEffect, type CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/v2/ArticleCard";
import ReadyCta from "@/components/v2/ReadyCta";
import ResourceForm from "@/components/v2/ResourceForm";
import { ARTICLES } from "@/lib/articles";

const ANCHORS = ["presse", "articles", "guide-parentalite", "ipep"];
const PRESS = [
  { href: "https://www.ouest-france.fr/societe/egalite-hommes-femmes/a-partir-de-ce-jeudi-les-francaises-cessent-detre-payees-un-label-nantais-pour-legalite-salariale-en-entreprise-4ee51b4c-e3f6-11f1-9a72-32f9104dab1b", img: "eff5857052f9ffa173e24373e6f51154.png", h: 40 },
  { href: "https://www.leparisien.fr/etudiant/sortir/nantes/eve-conference-deugenie-druart-legalite-de-genre-en-entreprise-et-le-women-equity-label/", img: "117913c3669ccc08f335c92a7b35e03e.png", h: 34 },
];
const SPOTIFY = "https://open.spotify.com/episode/6FwqPKAXeIo3JV9AHatXV7";
const AUSHA = "https://smartlink.ausha.co/heforshe-audencia-2/egalite-des-genres-au-travail-rendez-vous-en-2167-avec-eugenie-druart";

const logoRow: CSSProperties = { height: 56, display: "flex", alignItems: "center" };
const moreRow: CSSProperties = { marginTop: "auto", paddingTop: 8 };
const secCol: CSSProperties = { display: "flex", flexDirection: "column", gap: 20 };
const h2Big: CSSProperties = { fontSize: 44, lineHeight: 1.1 };

type Press = { alt: string; brand?: string; tag: string; title: string; src: string; more: string; more2?: string };
type Block = { tag: string; h2: string; p: string; pts: string[]; formTitle: string; submit: string };

const Ressources = () => {
  const { t } = useTranslation();
  const { hash } = useLocation();
  const k = (key: string) => `v2.ressources.${key}`;
  const html = (key: string) => ({ __html: t(k(key)) });
  const obj = <T,>(key: string) => t(k(key), { returnObjects: true }) as T;

  const chips = obj<string[]>("chips");
  const press = obj<Press[]>("press.items");
  const tools = obj<{ tag: string; title: string; p: string; btn: string }[]>("tools.items");
  const guide = obj<Block>("guide");
  const ipep = obj<Block>("ipep");

  // Arrivée depuis une autre page sur /ressources#ancre : on défile jusqu'à la section.
  useEffect(() => {
    const id = hash.slice(1);
    if (ANCHORS.includes(id)) document.getElementById(id)?.scrollIntoView();
    else if (!hash) window.scrollTo(0, 0);
  }, [hash]);

  const intro = (block: Block) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <span className="tag">{block.tag}</span>
      <h2 className="h2p b" style={{ fontSize: 36, lineHeight: 1.15 }}>{block.h2}</h2>
      <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55 }}>{block.p}</p>
      <ul className="pts">{block.pts.map((pt) => <li key={pt}>{pt}</li>)}</ul>
    </div>
  );

  return (
    <div className="w2 w2-page" style={{ background: "linear-gradient(180deg, #FFF6ED 0%, #FFFFFF 30%)" }}>
      <Header />

      <section className="w2-sec" style={{ padding: "40px 24px 24px", display: "flex", flexWrap: "wrap", gap: 40, alignItems: "center" }}>
        <div style={{ flex: "999 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="st">{t(k("st"))}</div>
          <h1 className="h1p" style={{ fontSize: 56 }} dangerouslySetInnerHTML={html("h1")} />
          <p className="lead" style={{ maxWidth: 640 }}>{t(k("lead"))}</p>
          <nav aria-label={t(k("navAria"))} style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {ANCHORS.map((id, i) => <a key={id} className="chip" href={`#${id}`}>{chips[i]}</a>)}
          </nav>
        </div>
      </section>

      <section id="presse" className="w2-sec" style={{ ...secCol, padding: "48px 24px 0" }}>
        <div className="st">{t(k("press.st"))}</div>
        <h2 className="h2p a" style={h2Big} dangerouslySetInnerHTML={html("press.h2")} />
        <div className="fgrid">
          {PRESS.map((item, i) => (
            <a key={item.href} className="fcard" href={item.href} target="_blank" rel="noopener">
              <div style={logoRow}><img src={`/v2/${item.img}`} alt={press[i].alt} style={{ height: item.h, width: "auto" }} /></div>
              <span className="tag">{press[i].tag}</span>
              <h3>{press[i].title}</h3>
              <p style={{ color: "#5A5555" }}>{press[i].src}</p>
              <span className="more" style={moreRow}>{press[i].more}</span>
            </a>
          ))}
          <div className="fcard">
            <div style={logoRow}>
              <a href={SPOTIFY} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 700, color: "#27276D", fontSize: 17, textDecoration: "none" }}>
                <img src="/v2/0ea2802dacb9c49ff03c94a48da892ab.png" alt={press[2].alt} style={{ width: 44, height: 44, borderRadius: 10, display: "block" }} />
                {press[2].brand}
              </a>
            </div>
            <span className="tag">{press[2].tag}</span>
            <h3>{press[2].title}</h3>
            <p style={{ color: "#5A5555" }}>{press[2].src}</p>
            <span style={{ ...moreRow, display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
              <a className="more" href={SPOTIFY} target="_blank" rel="noopener">{press[2].more}</a>
              <a className="more" href={AUSHA} target="_blank" rel="noopener">{press[2].more2}</a>
            </span>
          </div>
        </div>
      </section>

      <section id="articles" className="w2-sec sp" style={{ ...secCol, padding: "72px 24px 0" }}>
        <div className="st">{t(k("articles.st"))}</div>
        <h2 className="h2p a" style={h2Big} dangerouslySetInnerHTML={html("articles.h2")} />
        <div className="fgrid">
          {ARTICLES.map((article, i) => (
            <ArticleCard key={article.slug} slug={article.slug} withDesc featured={i === 0} tag={i === 0 ? t(k("articles.featTag")) : undefined} />
          ))}
        </div>
        <div style={{ background: "#27276D", borderRadius: 24, padding: "28px 32px", color: "#FFFFFF", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
          <p style={{ margin: 0, fontSize: 19, flex: "1 1 480px", minWidth: 0 }} dangerouslySetInnerHTML={html("articles.banner")} />
          <a className="btn b-white-v" href="#guide-parentalite">{t(k("articles.bannerBtn"))}</a>
        </div>
      </section>

      <section className="w2-sec sp" style={{ ...secCol, padding: "72px 24px 0" }}>
        <div className="st">{t(k("tools.st"))}</div>
        <h2 className="h2p a" style={h2Big} dangerouslySetInnerHTML={html("tools.h2")} />
        <div className="two" style={{ gap: 20 }}>
          {tools.map((tool, i) => (
            <div key={tool.title} className="tool" style={{ background: "#F3F0FD", boxShadow: "none" }}>
              <div className="in">
                <span className="tag">{tool.tag}</span>
                <h3>{tool.title}</h3>
                <p>{tool.p}</p>
                <a className="btn b-violet" href={i === 0 ? "#guide-parentalite" : "#ipep"} style={{ marginTop: 6 }}>{tool.btn}</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ height: 72 }} />

      <section id="guide-parentalite" style={{ background: "#FFFFFF" }}>
        <div className="w2-sec two" style={{ padding: "72px 24px", gap: 48, alignItems: "start" }}>
          {intro(guide)}
          <ResourceForm type="guide-parentalite" title={guide.formTitle} submitLabel={guide.submit} />
        </div>
      </section>

      <section id="ipep" style={{ background: "#F3F0FD" }}>
        <div className="w2-sec two" style={{ padding: "72px 24px", gap: 48, alignItems: "start" }}>
          {intro(ipep)}
          <ResourceForm type="ipep" title={ipep.formTitle} submitLabel={ipep.submit} withHeadcount />
        </div>
      </section>

      <ReadyCta />
      <Footer />
    </div>
  );
};

export default Ressources;
