import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ArticleLayout from "@/components/v2/ArticleLayout";
import NotFound from "./NotFound";
import { ARTICLES, type ArticleSlug } from "@/lib/articles";

/** /ressources/<slug> : affiche l'article s'il est rédigé, sinon la page introuvable. */
const Article = () => {
  const { slug } = useParams();
  const { i18n } = useTranslation();
  const known = ARTICLES.some((article) => article.slug === slug);
  if (!known || !i18n.exists(`v2.articles.items.${slug}.page.body`)) return <NotFound />;
  return <ArticleLayout slug={slug as ArticleSlug} />;
};

export default Article;
