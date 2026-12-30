import { Children, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

type Props = {
  children: ReactNode;
  /** Classes de la piste (ex. grille « g3 » conservée sur grand écran). */
  className?: string;
  style?: CSSProperties;
  /** Carrousel à toutes les largeurs (3 cartes visibles et flèches sur ordinateur) ; sinon uniquement sur mobile. */
  always?: boolean;
  /** Contenu affiché à gauche des flèches (titre de la rangée). */
  head?: ReactNode;
};

const Arrow = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Rangée défilante au doigt (scroll-snap) avec points de pagination ; flèches sur ordinateur en mode `always`. */
const Carousel = ({ children, className = "", style, always, head }: Props) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const [index, setIndex] = useState(0);
  const [ends, setEnds] = useState({ prev: false, next: true });

  const offsets = useCallback(() => {
    const items = Array.from(ref.current?.children ?? []) as HTMLElement[];
    const base = items[0]?.offsetLeft ?? 0;
    return items.map((item) => item.offsetLeft - base);
  }, []);

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = offsets();
    let nearest = 0;
    pos.forEach((left, i) => {
      if (Math.abs(left - el.scrollLeft) < Math.abs(pos[nearest] - el.scrollLeft)) nearest = i;
    });
    const atEnd = max > 2 && el.scrollLeft >= max - 2;
    setIndex(atEnd && max < pos[pos.length - 1] + 2 ? pos.length - 1 : nearest);
    setEnds({ prev: el.scrollLeft > 2, next: el.scrollLeft < max - 2 });
  }, [offsets]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync, count]);

  const go = (target: number) => {
    const el = ref.current;
    if (!el) return;
    const pos = offsets();
    el.scrollTo({ left: pos[Math.max(0, Math.min(pos.length - 1, target))] ?? 0 });
  };

  const move = (dir: 1 | -1) => {
    const el = ref.current;
    const first = el?.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    const perView = Math.max(1, Math.round(el.clientWidth / first.offsetWidth));
    const pos = offsets();
    let current = 0;
    pos.forEach((left, i) => {
      if (Math.abs(left - el.scrollLeft) < Math.abs(pos[current] - el.scrollLeft)) current = i;
    });
    go(current + dir * perView);
  };

  return (
    <div className={`w2-car${always ? " all" : ""}`}>
      {(head || always) && (
        <div className="w2-car-head">
          {head}
          {always && (
            <div className="w2-car-nav">
              <button type="button" aria-label={t("v2.shared.prev")} disabled={!ends.prev} onClick={() => move(-1)}>
                <Arrow d="M15 18l-6-6 6-6" />
              </button>
              <button type="button" aria-label={t("v2.shared.next")} disabled={!ends.next} onClick={() => move(1)}>
                <Arrow d="M9 18l6-6-6-6" />
              </button>
            </div>
          )}
        </div>
      )}
      <div ref={ref} className={`w2-car-track${always ? "" : " sw"}${className ? ` ${className}` : ""}`} style={style}>
        {children}
      </div>
      {count > 1 && (
        <div className="w2-car-dots">
          {Array.from({ length: count }, (_, i) => (
            <button key={i} type="button" className={i === index ? "on" : undefined} aria-label={`${i + 1} / ${count}`} aria-current={i === index || undefined} onClick={() => go(i)} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
