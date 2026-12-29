/**
 * Pages détail /formations/<slug> : données non textuelles.
 * Les textes sont dans i18n : v2.formationPages.items.<slug> (page) et .cards.<slug> (carte « Vous aimerez aussi »).
 */
export const FORMATION_IMG: Record<string, string> = {
  "sexisme-ordinaire": "63390b651ba99350cbf7521d86cb8aaf.jpg",
  "referent-harcelement": "db24350929268b6bcc50a38f79cbf199.jpg",
  "handicaps-invisibles-sante-mentale": "fc34a1c97dbfc6d867b85cc68e2f8e09.jpg",
  "leadership-au-feminin": "5f9fc001d927581c27f06ae4d9235192.jpg",
  "biais-inconscients": "e4e009701f5d27747b75454b3c0ec0c8.jpg",
  "place-des-hommes": "e9ab008a04c50a4689db305767488658.jpg",
  "cartes-sur-table": "b338d2ae0bca18ed6446e5db218642b0.jpg",
  "quiz-buzzer": "2a4e160dedbbad633f85dcd7466036bf.jpg",
  "cartes-a-gratter": "92b9e97591a545acd9d7305743e50a32.jpg",
  "oser-ou-ne-pas-oser": "664bd455aa0d986d2dbef3fdc1ee5884.jpg",
  "escape-game": "ab822330ff5e957bbf86cf2997e94ba8.jpg",
  "theatre-forum": "bd2faed4cb3848b6ffd6092b123cce63.jpg",
  "sante-des-femmes": "bb5fa843a34050c88395f399f68f16ff.jpg",
  "jeu-handicaps-invisibles": "6c1097dddfddf234227096abecff0809.jpg",
  "duerp-genre": "ee3ae74caef50cd2af4e2a4611a07ef1.jpg",
  "parentalite": "30bda49ddb6eccfa9dfe842641171189.jpg",
  "equilibre-des-temps-de-vie": "6ac7de6494e089749ae0e680757c021b.jpg",
  "autonomie-financiere": "394d3239c68cda3e93bb951f3d3e2204.jpg",
};

/** group : ancre de la rubrique sur /formations (fil d'Ariane) ; related : cartes « Vous aimerez aussi ». */
export const FORMATION_PAGES: Record<string, { group: string; related: string[] }> = {
  "sexisme-ordinaire": { group: "sexisme", related: ["referent-harcelement", "place-des-hommes", "biais-inconscients"] },
  "referent-harcelement": { group: "sexisme", related: ["sexisme-ordinaire", "handicaps-invisibles-sante-mentale", "biais-inconscients"] },
  "handicaps-invisibles-sante-mentale": { group: "sante", related: ["sexisme-ordinaire", "referent-harcelement", "place-des-hommes"] },
  "leadership-au-feminin": { group: "carrieres", related: ["place-des-hommes", "biais-inconscients", "sexisme-ordinaire"] },
  "biais-inconscients": { group: "carrieres", related: ["place-des-hommes", "leadership-au-feminin", "sexisme-ordinaire"] },
  "place-des-hommes": { group: "carrieres", related: ["leadership-au-feminin", "biais-inconscients", "sexisme-ordinaire"] },
  "cartes-sur-table": { group: "sexisme", related: ["escape-game", "oser-ou-ne-pas-oser", "sexisme-ordinaire"] },
  "quiz-buzzer": { group: "sexisme", related: ["cartes-sur-table", "cartes-a-gratter", "oser-ou-ne-pas-oser"] },
  "cartes-a-gratter": { group: "sexisme", related: ["quiz-buzzer", "cartes-sur-table", "sante-des-femmes"] },
  "oser-ou-ne-pas-oser": { group: "sexisme", related: ["leadership-au-feminin", "quiz-buzzer", "place-des-hommes"] },
  "escape-game": { group: "sexisme", related: ["cartes-sur-table", "quiz-buzzer", "sexisme-ordinaire"] },
  "theatre-forum": { group: "sexisme", related: ["escape-game", "cartes-sur-table", "place-des-hommes"] },
  "sante-des-femmes": { group: "sante", related: ["handicaps-invisibles-sante-mentale", "jeu-handicaps-invisibles", "duerp-genre"] },
  "jeu-handicaps-invisibles": { group: "sante", related: ["handicaps-invisibles-sante-mentale", "sante-des-femmes", "duerp-genre"] },
  "duerp-genre": { group: "sante", related: ["sante-des-femmes", "referent-harcelement", "handicaps-invisibles-sante-mentale"] },
  "parentalite": { group: "parentalite", related: ["equilibre-des-temps-de-vie", "place-des-hommes", "cartes-a-gratter"] },
  "equilibre-des-temps-de-vie": { group: "parentalite", related: ["parentalite", "handicaps-invisibles-sante-mentale", "autonomie-financiere"] },
  "autonomie-financiere": { group: "carrieres", related: ["biais-inconscients", "equilibre-des-temps-de-vie", "leadership-au-feminin"] },
};
