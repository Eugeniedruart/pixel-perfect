import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/** Page « introuvable » aux couleurs de la refonte (en-tête et pied de page communs). */
const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="w2 w2-page" data-testid="not-found" style={{ display: "flex", flexDirection: "column" }}>
      <Header />
      <section className="w2-sec" style={{ flex: 1, padding: "72px 24px 96px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 18 }}>
        <span className="tag" style={{ alignSelf: "center" }}>404</span>
        <h1 className="h1a" style={{ fontSize: 48, lineHeight: 1.1, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: t("v2.notFound.title") }} />
        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5, maxWidth: 560 }}>{t("v2.notFound.text")}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 8 }}>
          <Link className="btn b-violet" to="/">{t("v2.notFound.home")}</Link>
          <Link className="btn" to="/formations" style={{ background: "#FFFFFF", color: "#4141B5", border: "1.5px solid #4141B5" }}>{t("v2.notFound.formations")}</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default NotFound;
