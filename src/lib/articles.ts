/** Articles de /ressources : ordre d'affichage, image et « À lire aussi ». Les textes sont dans i18n (v2.articles.items.<slug>). */
export const ARTICLES = [
  { slug: "directive-transparence-salariale", img: "df55bf01e12719e6675f4c00471c2a0f.jpg" },
  { slug: "accord-egalite-professionnelle", img: "c4cd2ce2c031f1dd709ab0b399b15a1f.jpg" },
  { slug: "label-egalite-femmes-hommes", img: "1073f05c74c64196a09983bf531b65fd.jpg" },
  { slug: "sante-mentale-femmes-travail", img: "98001d14aee6255a5435dd99159331e4.jpg" },
  { slug: "diagnostic-tardif-femmes-travail", img: "2bb38a3d8d78be2551e3e14161bfd6b9.jpg" },
] as const;

export type ArticleSlug = (typeof ARTICLES)[number]["slug"];

export const RELATED: Partial<Record<ArticleSlug, ArticleSlug[]>> = {
  "directive-transparence-salariale": [
    "accord-egalite-professionnelle",
    "label-egalite-femmes-hommes",
    "sante-mentale-femmes-travail",
  ],
  "accord-egalite-professionnelle": [
    "directive-transparence-salariale",
    "label-egalite-femmes-hommes",
    "sante-mentale-femmes-travail",
  ],
  "label-egalite-femmes-hommes": [
    "directive-transparence-salariale",
    "accord-egalite-professionnelle",
    "sante-mentale-femmes-travail",
  ],
  "sante-mentale-femmes-travail": [
    "directive-transparence-salariale",
    "accord-egalite-professionnelle",
    "label-egalite-femmes-hommes",
  ],
  "diagnostic-tardif-femmes-travail": [
    "directive-transparence-salariale",
    "accord-egalite-professionnelle",
    "label-egalite-femmes-hommes",
  ],
};

/** Encart de la colonne latérale : IPEP® par défaut, Guide de la parentalité pour certains articles. */
export const ASIDES = {
  ipep: { img: "339a29757f7e92694d81287667163e56.jpg", to: "/ressources#ipep" },
  guide: { img: "be7c9e9b02e1bd369ff893892f3f85f3.jpg", to: "/ressources#guide-parentalite" },
} as const;

export const ASIDE_OF: Partial<Record<ArticleSlug, keyof typeof ASIDES>> = {
  "label-egalite-femmes-hommes": "guide",
  "sante-mentale-femmes-travail": "guide",
};

export const articleImg = (slug: string) => ARTICLES.find((a) => a.slug === slug)?.img;
