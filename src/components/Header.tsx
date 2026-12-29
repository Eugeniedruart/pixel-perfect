import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const NAV = [
  { key: "label", to: "/" },
  { key: "benchmark", to: "/benchmark" },
  { key: "conseil", to: "/conseil" },
  { key: "formations", to: "/formations" },
  { key: "conferences", to: "/conferences" },
  { key: "ressources", to: "/ressources" },
] as const;

const Header = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <header className="w2 w2-header">
      <Link to="/" style={{ flex: "none" }}>
        <img src="/v2/a4d0e04846dfe271625d64bf64d48d93.png" alt="WEL" className="w2-logo" />
      </Link>
      <nav aria-label={t("v2.header.navLabel")} className="w2-nav">
        {NAV.map((item) => (
          <NavLink key={item.key} to={item.to} end className={({ isActive }) => (isActive ? "active" : "")}>
            {t(`v2.header.nav.${item.key}`)}
          </NavLink>
        ))}
      </nav>
      <div className="w2-header-right">
        <LanguageSwitcher />
        <Link className="btn b-violet" to="/eligibilite">
          {t("v2.header.cta")}
        </Link>
        <button
          type="button"
          className="wel-burger"
          aria-label={t(open ? "v2.header.closeMenu" : "v2.header.openMenu")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
      <div className={`w2-panel${open ? " open" : ""}`}>
        {NAV.map((item) => (
          <NavLink
            key={item.key}
            to={item.to}
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? "lk active" : "lk")}
          >
            {t(`v2.header.nav.${item.key}`)}
          </NavLink>
        ))}
        <Link className="btn b-violet" to="/eligibilite" onClick={() => setOpen(false)}>
          {t("v2.header.cta")}
        </Link>
      </div>
    </header>
  );
};

export default Header;
