import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const MentionsLegales = () => {
  const { t } = useTranslation();
  return (
    <div className="w2" style={{ background: "#FFFFFF", minHeight: "100vh" }}>
      <Header />
      <section style={{ boxSizing: "border-box", maxWidth: 948, margin: "0 auto", padding: "48px 24px 72px", display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="st">{t("v2.legal.st")}</div>
          <h1 className="h1p" style={{ fontSize: 52, lineHeight: 1.1 }} dangerouslySetInnerHTML={{ __html: t("v2.legal.h1") }} />
        </div>
        <div className="legal pad48" style={{ background: "#FFFFFF", borderRadius: 28, padding: 48, boxShadow: "0 6px 20px rgba(54,50,50,.12)" }} dangerouslySetInnerHTML={{ __html: t("v2.legal.body") }} />
      </section>
      <Footer />
    </div>
  );
};

export default MentionsLegales;
