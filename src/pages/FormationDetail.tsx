import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import FormationLayout from "@/components/v2/FormationLayout";
import NotFound from "./NotFound";
import { FORMATION_PAGES } from "@/lib/formations";

/** /formations/<slug> : affiche la page détail si elle existe, sinon la page introuvable. */
const FormationDetail = () => {
  const { slug = "" } = useParams();
  const { i18n } = useTranslation();
  const known = Object.prototype.hasOwnProperty.call(FORMATION_PAGES, slug);
  if (!known || !i18n.exists(`v2.formationPages.items.${slug}.h1`)) return <NotFound />;
  return <FormationLayout slug={slug} />;
};

export default FormationDetail;
