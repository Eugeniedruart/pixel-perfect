import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { articleImg } from "@/lib/articles";
import { v2img } from "@/lib/v2img";

type Props = { slug: string; featured?: boolean; withDesc?: boolean; tag?: string };

/** Carte article (liste /ressources et « À lire aussi »). */
const ArticleCard = ({ slug, featured, withDesc, tag }: Props) => {
  const { t } = useTranslation();
  const k = (key: string) => t(`v2.articles.items.${slug}.${key}`);
  const body = (
    <>
      <span className="tag">{tag ?? k("tag")}</span>
      <h3>{k("title")}</h3>
      {withDesc && <p>{k("desc")}</p>}
      <div className="meta">
        <span>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
          {k("read")}
        </span>
        <span className="more">{t("v2.articles.readMore")}</span>
      </div>
    </>
  );
  return (
    <Link className={`fcard acard${featured ? " feat" : " fc"}`} to={`/ressources/${slug}`}>
      <img {...v2img(articleImg(slug), featured ? "(max-width: 900px) 100vw, 620px" : "(max-width: 640px) 110px, (max-width: 900px) 50vw, 400px")} alt={k("alt")} loading="lazy" width={640} height={400} />
      {featured ? <div className="in">{body}</div> : body}
    </Link>
  );
};

export default ArticleCard;
