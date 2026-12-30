import { useEffect, useState, type KeyboardEvent } from "react";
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

/** Pages où la barre d'appel collante n'apparaît pas (elles contiennent déjà le formulaire). */
const NO_STICKY = /\/(contact|eligibilite)$/;

const Chevron = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const closeOnEscape = (event: KeyboardEvent) => {
  if (event.key === "Escape") (document.activeElement as HTMLElement | null)?.blur();
};

/** Barre d'appel collante en bas d'écran (mobile) : visible après le haut de page, masquée à l'approche du pied de page. */
const StickyCta = ({ hidden }: { hidden: boolean }) => {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // Limite basse : le dernier bandeau d'appel de la page (il porte déjà les boutons), sinon le pied de page.
      const finals = document.querySelectorAll(".w2-cta-box, .cta48");
      const end = finals[finals.length - 1] ?? document.querySelector("footer");
      const endTop = end ? end.getBoundingClientRect().top : Infinity;
      setShow(window.scrollY > window.innerHeight * 0.7 && endTop > window.innerHeight - 120);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const on = show && !hidden;
  return (
    <div className={`w2 w2-sticky${on ? " on" : ""}`} aria-hidden={!on}>
      <Link className="btn b-violet" to="/contact" tabIndex={on ? 0 : -1}>
        {t("nav.cta")}
      </Link>
    </div>
  );
};

const Header = () => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(() => NAV.find((item) => item.sub && item.active(path))?.key ?? null);
  const close = () => setOpen(false);

  // Le menu plein écran bloque le défilement de la page ; il se referme à chaque changement de page.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className={`w2 w2-header${open ? " menu-open" : ""}`}>
        <Link to="/" onClick={close} style={{ flex: "none", display: "inline-flex", alignItems: "center" }}>
          <img src="/v2/a4d0e04846dfe271625d64bf64d48d93.png" alt="WEL" className="w2-logo" width={502} height={247} />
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
            aria-controls="w2-menu"
            onClick={() => setOpen(!open)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
        <div id="w2-menu" className={`w2-panel${open ? " open" : ""}`}>
          <nav aria-label={t("v2.header.navLabel")} className="lks">
            {NAV.map((item) => {
              const cls = item.active(path) ? "lk active" : "lk";
              if (!item.sub) return <Link key={item.key} to={item.to} onClick={close} className={cls}>{t(item.key)}</Link>;
              const expanded = group === item.key;
              return (
                <div key={item.key} className={`grp${expanded ? " on" : ""}`}>
                  <button type="button" className={cls} aria-expanded={expanded} onClick={() => setGroup(expanded ? null : item.key)}>
                    {t(item.key)}
                    <Chevron size={18} />
                  </button>
                  <div className="subs" hidden={!expanded}>
                    {item.sub.map((sub) => (
                      <Link key={sub.to} to={sub.to} onClick={close} className={`lk sub${path === sub.to ? " active" : ""}`}>{t(sub.key)}</Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>
          <Link className="btn b-violet" to="/contact" onClick={close}>
            {t("nav.cta")}
          </Link>
        </div>
      </header>
      {!NO_STICKY.test(path) && <StickyCta hidden={open} />}
    </>
  );
};

export default Header;
