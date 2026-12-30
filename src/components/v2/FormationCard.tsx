import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Carousel from "@/components/v2/Carousel";
import { v2img } from "@/lib/v2img";

export type CardText = { tag: string; title: string; desc: string; dur: string; aud: string; place?: string };

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden="true">{children}</svg>
);

type Props = { card: CardText; img: string; to: string; more: string; badge?: string };

/** Carte formation / thème de conférence de la maquette v2. */
export const FormationCard = ({ card, img, to, more, badge }: Props) => (
  <Link className="fcard fc" to={to}>
    <img className="fcard-img" {...v2img(img, "(max-width: 640px) 110px, (max-width: 900px) 50vw, 400px")} alt="" loading="lazy" width={640} height={360} />
    <span className="tag">{card.tag}</span>
    <h3>{card.title}</h3>
    <p>{card.desc}</p>
    <div className="meta">
      <span><Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>{card.dur}</span>
      <span><Icon><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .7 3 2.5 3 5" /></Icon>{card.aud}</span>
      {card.place && (
        <span><Icon><path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></Icon>{card.place}</span>
      )}
    </div>
    {badge && <span className="also">{badge}</span>}
    <span className="more">{more}</span>
  </Link>
);

const PHOTOS: Record<string, string> = {
  "Nabila Hocquard": "c6039c3906d9c9e3bf27c831b1d8e8c4.jpg",
  "Arnaud Guibret": "c232ead7511da9156a24ccd3a3eac278.jpg",
};

/** Bloc « Ils ont testé » commun aux pages formations et conférences. */
export const TestedSection = ({ padding }: { padding: string }) => {
  const { t } = useTranslation();
  const items = t("v2.shared.testimonials", { returnObjects: true }) as { q: string; name: string; role: string }[];
  return (
    <section className="w2-sec sp" style={{ padding, display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="st">{t("v2.shared.tested")}</div>
      <Carousel className="fgrid">
        {items.map((item) => (
          <figure key={item.name} className="wcard" style={{ margin: 0, borderRadius: 24, padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
            <div role="img" aria-label={t("v2.shared.starsAria")} style={{ color: "#F2B705", fontSize: 20, letterSpacing: 3, lineHeight: 1 }}>★★★★★</div>
            <blockquote style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{item.q}</blockquote>
            <figcaption style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 12, marginTop: "auto" }}>
              {PHOTOS[item.name] && (
                <img src={`/v2/${PHOTOS[item.name]}`} alt="" loading="lazy" className="ava" style={{ width: 52, height: 52, borderRadius: "50%", objectFit: "cover", objectPosition: "center 30%", flex: "none" }} />
              )}
              <span><b>{item.name}</b><br />{item.role}</span>
            </figcaption>
          </figure>
        ))}
      </Carousel>
    </section>
  );
};
