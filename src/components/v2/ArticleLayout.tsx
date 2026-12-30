import { useEffect, type MouseEvent } from "react";
import { Link, useHref, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/v2/ArticleCard";
import ReadyCta from "@/components/v2/ReadyCta";
import { ASIDES, ASIDE_OF, RELATED, articleImg, type ArticleSlug } from "@/lib/articles";

/**
 * Gabarit commun des articles /ressources/<slug>.
 * Textes : v2.articles.items.<slug> (tag, title, alt) et .page (lead, meta, body en HTML).
 */
const ArticleLayout = ({ slug }: { slug: ArticleSlug }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const prefix = useHref("/").replace(/\/$/, ""); // "" en français, "/en"… sinon
  const k = (key: string) => t(`v2.articles.items.${slug}.${key}`);
  const a = (key: string) => t(`v2.articles.aside.${key}`);
  const related = RELATED[slug] ?? [];
  const asideKey = ASIDE_OF[slug] ?? "ipep";
  const aside = ASIDES[asideKey];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Le corps est du HTML : on préfixe les liens internes par la langue et on les ouvre sans recharger la page.
  const body = k("page.body").replace(/href="\//g, `href="${prefix}/`);
  const onBodyClick = (e: MouseEvent<HTMLElement>) => {
    const link = (e.target as HTMLElement).closest("a");
    if (!link || link.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(link.href);
    if (url.origin !== window.location.origin) return;
    e.preventDefault();
    const path = prefix && url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) || "/" : url.pathname;
    navigate(path + url.search + url.hash);
  };

  return (
    <div className="w2 w2-page" style={{ background: "linear-gradient(180deg, #FFF6ED 0%, #FFFFFF 18%)" }}>
      <Header />

      <section className="w2-sec" style={{ padding: "32px 24px 0", display: "flex", flexDirection: "column", gap: 18 }}>
        <div className="crumb">
          <Link to="/ressources">{t("v2.articles.crumb1")}</Link> › <Link to="/ressources#articles">{t("v2.articles.crumb2")}</Link>
        </div>
        <span className="tag">{k("tag")}</span>
        <h1 className="h1a" style={{ fontSize: 48, lineHeight: 1.12, fontWeight: 500, maxWidth: 980 }}>{k("title")}</h1>
        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, maxWidth: 820, color: "#5A5555" }}>{k("page.lead")}</p>
        <div className="meta" style={{ border: 0, padding: 0, margin: 0 }}>
          <span>
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            {k("page.meta")}
          </span>
        </div>
        <img src={`/v2/${articleImg(slug)}`} alt={k("alt")} style={{ width: "100%", aspectRatio: "21 / 8", objectFit: "cover", borderRadius: 24, boxShadow: "0 6px 20px rgba(54,50,50,.12)", marginTop: 8 }} />
      </section>

      <section className="w2-sec two2" style={{ padding: "48px 24px 0" }}>
        <article className="art" onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: body }} />
        <aside className="side">
          <div className="wcard" style={{ borderRadius: 24, overflow: "hidden" }}>
            <img src={`/v2/${aside.img}`} alt="" loading="lazy" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} />
            <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
              <span className="tag">{a(`${asideKey}.tag`)}</span>
              <b style={{ fontSize: 18, lineHeight: 1.3, color: "#27276D" }}>{a(`${asideKey}.title`)}</b>
              <span style={{ fontSize: 15, lineHeight: 1.45 }}>{a(`${asideKey}.p`)}</span>
              <Link className="btn b-violet" to={aside.to} style={{ minHeight: 42, fontSize: 15 }}>{a(`${asideKey}.btn`)}</Link>
            </div>
          </div>
          <div style={{ background: "#F3F0FD", borderRadius: 24, padding: 22, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
            <b style={{ fontSize: 18, color: "#27276D" }}>{a("qTitle")}</b>
            <span style={{ fontSize: 15, lineHeight: 1.45 }}>{a("qP")}</span>
            <Link className="btn" to="/contact" style={{ background: "#FFFFFF", color: "#4141B5", border: "1.5px solid #4141B5", minHeight: 42, fontSize: 15 }}>{a("qBtn")}</Link>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="w2-sec sp" style={{ padding: "72px 24px 0", display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="st">{t("v2.articles.also")}</div>
          <div className="fgrid">{related.map((s) => <ArticleCard key={s} slug={s} />)}</div>
        </section>
      )}

      <ReadyCta />
      <Footer />
    </div>
  );
};

export default ArticleLayout;
