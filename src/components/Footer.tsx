import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="w2 w2-footer">
      <span>{t("v2.footer.tagline")}</span>
      <span className="links">
        <a className="w2-a" href="https://www.linkedin.com/company/women-equity-label/" target="_blank" rel="noopener noreferrer">
          {t("v2.footer.linkedin")}
        </a>
        <Link className="w2-a" to="/mentions-legales">{t("v2.footer.mentions")}</Link>
        <Link className="w2-a" to="/politique-confidentialite">{t("v2.footer.privacy")}</Link>
        <Link className="w2-a" to="/gestion-cookies">{t("v2.footer.cookies")}</Link>
      </span>
    </footer>
  );
};

export default Footer;
