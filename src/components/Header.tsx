import { useState, type KeyboardEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

type Item = { key: string; to: string; active: (path: string) => boolean; sub?: { key: string; to: string }[] };

const under = (...roots: string[]) => (path: string) => roots.some((r) => path === r || path.startsWith(`${r}/`));

// Libellés : clés déjà traduites de l'ancien site (nav.*) et clés v2.header.nav.*.
const NAV: Item[] = [
  {
    key: "v2.header.nav.label",
    to: "/#label",
    active: (path) => path === "/" || path === "/methodologie",
    sub: [
      { key: "nav.label", to: "/" },
      { key: "nav.methodologie", to: "/methodologie" },
    ],
  },
  {
    key: "nav.offres",
    to: "/#offres",
    active: under("/benchmark", "/conseil", "/formations", "/conferences"),
    sub: [
      { key: "v2.header.nav.benchmark", to: "/benchmark" },
      { key: "v2.header.nav.conseil", to: "/conseil" },
      { key: "v2.header.nav.formations", to: "/formations" },
      { key: "v2.header.nav.conferences", to: "/conferences" },
    ],
  },
  { key: "nav.labeled", to: "/entreprises-labellisees", active: under("/entreprises-labellisees") },
  { key: "v2.header.nav.ressources", to: "/ressources", active: under("/ressources") },
  { key: "nav.contact", to: "/contact", active: under("/contact") },
];

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const closeOnEscape = (event: KeyboardEvent) => {
  if (event.key === "Escape") (document.activeElement as HTMLElement | null)?.blur();
};

const Header = () => {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  const path = useLocation().pathname.replace(/\/$/, "") || "/";
  const close = () => setOpen(false);

  return (
    <header className="w2 w2-header">
      <Link to="/" style={{ flex: "none" }}>
        <img src="/v2/a4d0e04846dfe271625d64bf64d48d93.png" alt="WEL" className="w2-logo" />
      </Link>
      <nav aria-label={t("v2.header.navLabel")} className="w2-nav">
        {NAV.map((item) => {
          const cls = item.active(path) ? "active" : "";
          if (!item.sub) return <Link key={item.key} to={item.to} className={cls}>{t(item.key)}</Link>;
          return (
            <div key={item.key} className="wel-dd" onKeyDown={closeOnEscape}>
              <Link to={item.to} className={cls} aria-haspopup="true">
                {t(item.key)}
                <Chevron />
              </Link>
              <div className="wel-dd-menu">
                <div className="wel-dd-box">
                  {item.sub.map((sub) => <Link key={sub.to} to={sub.to}>{t(sub.key)}</Link>)}
                </div>
              </div>
            </div>
          );
        })}
      </nav>
      <div className="w2-header-right">
        <LanguageSwitcher />
        <Link className="btn b-violet" to="/contact">
          {t("nav.cta")}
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
          <div key={item.key} className="grp">
            <Link to={item.to} onClick={close} className={item.active(path) ? "lk active" : "lk"}>{t(item.key)}</Link>
            {item.sub?.map((sub) => (
              <Link key={sub.to} to={sub.to} onClick={close} className="lk sub">{t(sub.key)}</Link>
            ))}
          </div>
        ))}
        <Link className="btn b-violet" to="/contact" onClick={close}>
          {t("nav.cta")}
        </Link>
      </div>
    </header>
  );
};

export default Header;
