import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Carousel from "@/components/v2/Carousel";
import kanomaVideo from "@/assets/testimonials/kanoma-video.mp4.asset.json";

const LOGOS = [
  { src: "d257dbc86282e68b290b5406a72cab68.png", name: "La Cité des Congrès de Nantes" },
  { src: "e216b83489d1019843a5207254f74f98.png", name: "Mobiapps" },
  { src: "790976f71d1f92b644e80dd57ced3a4e.png", name: "Kanoma" },
  { src: "e1163bb298ffe862c5bff6f3531e4583.png", name: "Prolaser" },
  { src: "004f4d32f3465e90c048dc63cac92f41.png", name: "Valeuriad" },
];

/** Mur de vidéos, dans l'ordre de la maquette. `click` : photo remplacée par la vidéo au clic. */
const VIDEOS: { video: string; poster: string; click?: boolean; pos?: string }[] = [
  { video: "/v2/7092ed935859f1087cc92e9674b5e354.mp4", poster: "/v2/6a1a1ba0cf655a9b05afce9b9f4cc5cf.jpg" },
  { video: "/v2/31ac5b5b6ac2f940c9c28dd366d99f1f.mp4", poster: "/v2/stephane-maisonneuve-169.jpg", click: true, pos: "center" },
  { video: "/v2/4121b0c137795d0207dc5c77be4ef338.mp4", poster: "/v2/3fa35594fde30bc65f0df7d2a8147a7a.jpg" },
  { video: kanomaVideo.url, poster: "/v2/eff59aa59a0828646e0f21113c0a70b6.jpg", click: true },
];

const WORD_PHOTOS = [
  { src: "280ec9ffc7d6ede15e37d36f8251d67d.jpg", pos: "center 30%" },
  { src: "35d82c472928f2c8f3ceca38c156af9f.jpg", pos: "center 30%" },
  { src: "stephane-maisonneuve.jpg", pos: "center 30%" },
  { src: "d52f1719cf7863d24aeebe765f261602.jpg", pos: "center 30%" },
  { src: "01f1c84da2af8b18952bd8d977b3fae9.jpg", pos: "center 25%" },
  { src: "c6039c3906d9c9e3bf27c831b1d8e8c4.jpg", pos: "center 30%" },
];
const BIG_PHOTOS = [
  { src: "d82587e967de9a052ed19417c5c990ee.jpg", pos: "center 40%" },
  { src: "c818f70e9225dcc420745de837c3df19.jpg", pos: undefined },
];
/** Logos des cartes ; `null` : nom en toutes lettres (Exponantes). */
const LIST_LOGOS: (string | null)[] = [
  "d257dbc86282e68b290b5406a72cab68.png",
  "e216b83489d1019843a5207254f74f98.png",
  "790976f71d1f92b644e80dd57ced3a4e.png",
  null,
  "e1163bb298ffe862c5bff6f3531e4583.png",
  "004f4d32f3465e90c048dc63cac92f41.png",
];

const sec: CSSProperties = { padding: "72px 24px 0", display: "flex", flexDirection: "column", gap: 32 };
const headC: CSSProperties = { display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" };
const h2s: CSSProperties = { fontSize: 44, lineHeight: 1.12, color: "#363232" };
const frame: CSSProperties = { width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 22, display: "block" };

/** Photo avec bouton lecture : au clic, la vidéo prend la place de la photo et démarre. */
const ClickToPlay = ({ video, poster, pos, alt, playLabel }: { video: string; poster: string; pos?: string; alt: string; playLabel: string }) => {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!playing || !ref.current) return;
    ref.current.focus();
    ref.current.play().catch(() => undefined);
  }, [playing]);

  if (playing) {
    return <video ref={ref} src={video} poster={poster} controls playsInline autoPlay aria-label={alt} style={{ ...frame, background: "#27276D" }} />;
  }
  return (
    <div style={{ position: "relative" }}>
      <img src={poster} alt={alt} loading="lazy" style={{ ...frame, objectPosition: pos }} />
      <button type="button" className="w2-play" aria-label={playLabel} onClick={() => setPlaying(true)}>
        <span>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </button>
    </div>
  );
};

const EntreprisesLabellisees = () => {
  const { t } = useTranslation();
  const k = (key: string) => `v2.labeled.${key}`;
  const html = (key: string) => ({ __html: t(k(key)) });
  const arr = <T,>(key: string) => t(k(key), { returnObjects: true }) as T[];

  const videos = arr<{ aria: string; play?: string; q: string; name: string; role: string }>("videos.items");
  const words = arr<{ q: string; name: string; role: string }>("words.items");
  const photos = arr<{ alt: string; k: string; q: string; name: string; role: string }>("photos");
  const list = arr<{ name: string; sector: string; d: string }>("list.items");

  const quote = (item: { q: string; name: string; role: string }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <p className="it" style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: "#27276D" }}>{item.q}</p>
      <span style={{ fontSize: 15, lineHeight: 1.4 }}>
        <b style={{ color: "#27276D" }}>{item.name}</b> · {item.role}
      </span>
    </div>
  );

  return (
    <div className="w2 w2-page p40">
      <Header />

      <section className="w2-sec" style={{ padding: "48px 24px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" }}>
        <div className="st">{t(k("st"))}</div>
        <h1 className="h1p" style={{ fontSize: 60, maxWidth: 900 }} dangerouslySetInnerHTML={html("h1")} />
        <p className="lead" style={{ maxWidth: 760 }}>{t(k("lead"))}</p>
        <div className="logo-row" style={{ display: "flex", flexWrap: "wrap", gap: 36, alignItems: "center", justifyContent: "center", marginTop: 20 }}>
          {LOGOS.map((logo) => (
            <img key={logo.src} src={`/v2/${logo.src}`} alt={logo.name} style={{ height: 40, width: "auto", maxWidth: 150, objectFit: "contain", opacity: 0.9 }} />
          ))}
          <b style={{ fontSize: 18, letterSpacing: ".08em", color: "#363232" }}>EXPONANTES</b>
        </div>
      </section>

      <section className="w2-sec sp" style={sec}>
        <div style={headC}>
          <div className="st">{t(k("videos.st"))}</div>
          <h2 className="h2p a" style={h2s} dangerouslySetInnerHTML={html("videos.h2")} />
        </div>
        {[0, 2].map((start) => (
          <div key={start} className="g2" style={{ gap: 24, alignItems: "start" }}>
            {videos.slice(start, start + 2).map((item, j) => {
              const v = VIDEOS[start + j];
              return (
                <figure key={item.aria} style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
                  {v.click ? (
                    <ClickToPlay video={v.video} poster={v.poster} pos={v.pos} alt={item.aria} playLabel={item.play ?? item.aria} />
                  ) : (
                    <video src={v.video} poster={v.poster} controls playsInline preload="none" aria-label={item.aria} style={{ ...frame, background: "#27276D" }} />
                  )}
                  {quote(item)}
                </figure>
              );
            })}
          </div>
        ))}
      </section>

      <section className="w2-sec sp" style={sec}>
        <div style={headC}>
          <div className="st">{t(k("words.st"))}</div>
          <h2 className="h2p a" style={h2s} dangerouslySetInnerHTML={html("words.h2")} />
        </div>
        <Carousel className="g3" style={{ gap: 20 }}>
          {words.map((item, i) => (
            <figure key={i} className="wcard" style={{ margin: 0, padding: 28, gap: 16, borderRadius: 24, display: "flex", flexDirection: "column" }}>
              <p className="it" style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#27276D" }}>{item.q}</p>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 14, marginTop: "auto" }}>
                <img src={`/v2/${WORD_PHOTOS[i].src}`} alt="" loading="lazy" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", objectPosition: WORD_PHOTOS[i].pos, flex: "none" }} />
                <span style={{ fontSize: 14.5, lineHeight: 1.4 }}>
                  <b style={{ color: "#27276D" }}>{item.name}</b>
                  <br />
                  {item.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </section>

      <section className="w2-sec sp" style={sec}>
        <Carousel className="g2" style={{ gap: 24, alignItems: "stretch" }}>
          {photos.map((item, i) => (
            <figure key={i} className="mcard" style={{ margin: 0, padding: 0, overflow: "hidden", gap: 0 }}>
              <img src={`/v2/${BIG_PHOTOS[i].src}`} alt={item.alt} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", objectPosition: BIG_PHOTOS[i].pos, display: "block" }} />
              <figcaption style={{ padding: 26, display: "flex", flexDirection: "column", gap: 12 }}>
                <span style={{ fontSize: 13, letterSpacing: ".12em", color: "#4141B5", fontWeight: 700 }}>{item.k}</span>
                {quote(item)}
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </section>

      <section className="w2-sec sp" style={sec}>
        <div style={headC}>
          <div className="st">{t(k("list.st"))}</div>
          <h2 className="h2p a" style={h2s} dangerouslySetInnerHTML={html("list.h2")} />
        </div>
        <div className="g3" style={{ gap: 20 }}>
          {list.map((item, i) => (
            <article key={i} className="mcard" style={{ padding: 24, gap: 12 }}>
              {LIST_LOGOS[i] ? (
                <img src={`/v2/${LIST_LOGOS[i]}`} alt="" loading="lazy" style={{ height: 36, width: "auto", maxWidth: 150, objectFit: "contain", objectPosition: "left", display: "block", alignSelf: "flex-start" }} />
              ) : (
                <b aria-hidden="true" style={{ fontSize: 17, letterSpacing: ".08em", color: "#363232", lineHeight: "36px" }}>EXPONANTES</b>
              )}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#27276D" }}>{item.name}</h3>
                <span style={{ fontSize: 13, color: "#6B6666" }}>{item.sector}</span>
              </div>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5 }}>{item.d}</p>
              <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", padding: "5px 10px", borderRadius: 999, background: "#EAE6FC", color: "#27276D" }}>{t(k("list.badge"))}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="w2-sec sp spb" style={{ padding: "64px 24px" }}>
        <div className="cta48">
          <div style={{ flex: "1 1 520px", display: "flex", flexDirection: "column", gap: 10, minWidth: 0 }}>
            <h2 className="h2p b" style={{ fontSize: 34 }} dangerouslySetInnerHTML={html("cta.h2")} />
            <p style={{ margin: 0, fontSize: 17 }}>{t(k("cta.p"))}</p>
          </div>
          <div className="btns">
            <Link className="btn b-white-v" to="/contact">{t(k("cta.btn1"))}</Link>
            <Link className="btn b-ghost" to="/eligibilite">{t(k("cta.btn2"))}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EntreprisesLabellisees;
