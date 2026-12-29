import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

/** Bandeau final « Votre organisation est-elle prête pour le label WEL ? ». */
const ReadyCta = () => {
  const { t } = useTranslation();
  return (
    <section className="w2-sec" style={{ padding: "64px 24px" }}>
      <div className="cta48">
        <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
          <h2 className="h2p b" style={{ fontSize: 34 }} dangerouslySetInnerHTML={{ __html: t("v2.ressources.cta.h2") }} />
          <p style={{ margin: 0, fontSize: 17 }}>{t("v2.ressources.cta.p")}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link className="btn b-white-v" to="/eligibilite">{t("v2.ressources.cta.btn1")}</Link>
          <Link className="btn b-ghost" to="/contact">{t("v2.ressources.cta.btn2")}</Link>
        </div>
      </div>
    </section>
  );
};

export default ReadyCta;
