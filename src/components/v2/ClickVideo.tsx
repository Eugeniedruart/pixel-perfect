import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  video: string;
  poster: string;
  /** Description de la vidéo (texte alternatif de l'image d'attente et de la vidéo). */
  alt: string;
  /** Libellé du bouton lecture ; par défaut, la description. */
  playLabel?: string;
  /** Cadrage de l'image d'attente. */
  pos?: string;
  muted?: boolean;
  /** Image d'attente chargée tout de suite (vidéo visible dès l'arrivée sur la page). */
  eager?: boolean;
  style?: CSSProperties;
};

/** Image d'attente avec bouton lecture central : la vidéo n'est chargée et lancée qu'au clic. */
const ClickVideo = ({ video, poster, alt, playLabel, pos, muted, eager, style }: Props) => {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!playing || !ref.current) return;
    ref.current.focus();
    ref.current.play().catch(() => undefined);
  }, [playing]);

  return (
    <div className="w2-vid" style={style}>
      {playing ? (
        <video ref={ref} src={video} poster={poster} controls playsInline autoPlay muted={muted} preload="metadata" aria-label={alt} />
      ) : (
        <>
          <img src={poster} alt={alt} loading={eager ? undefined : "lazy"} width={1280} height={720} style={{ objectPosition: pos }} />
          <button type="button" className="w2-play" aria-label={playLabel ?? alt} onClick={() => setPlaying(true)}>
            <span>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        </>
      )}
    </div>
  );
};

export default ClickVideo;
