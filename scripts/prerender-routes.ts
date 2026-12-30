import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  SITE_URL,
  langPrefix,
  type Language,
} from "../src/lib/i18n-routes";

export { SITE_URL };

export interface RouteMeta {
  title: string;
  description: string;
}

export interface RouteDefinition {
  path: string;
  meta: Record<Language, RouteMeta>;
}

/** Pages of the v2 site, with their meta in every language (French, English, Spanish, German, Swedish). */
const frOnly = (
  path: string,
  title: string,
  description: string,
  en: RouteMeta,
  es: RouteMeta,
  de: RouteMeta,
  sv: RouteMeta
): RouteDefinition => ({
  path,
  meta: Object.fromEntries(
    LANGUAGES.map((lang) => [
      lang,
      lang === "en" ? en : lang === "es" ? es : lang === "de" ? de : lang === "sv" ? sv : { title, description },
    ])
  ) as Record<Language, RouteMeta>,
});

export const routeDefinitions: RouteDefinition[] = [
  {
    path: "/",
    meta: {
      fr: {
        title: "WEL – Label égalité professionnelle femmes-hommes",
        description:
          "Premier label européen de l'égalité professionnelle femmes-hommes : diagnostic sur 4 piliers, plan d'action et 3 ans d'accompagnement.",
      },
      en: {
        title: "WEL – Women Equity Label | Workplace gender equality label",
        description:
          "WEL (Women Equity Label) is the label dedicated to workplace gender equality. Diagnosis, certification and support for organisations.",
      },
      es: {
        title: "WEL – Women Equity Label | Sello de igualdad profesional",
        description:
          "WEL (Women Equity Label) es el sello dedicado a la igualdad profesional entre mujeres y hombres. Diagnóstico, certificación y acompañamiento.",
      },
      de: {
        title: "WEL – Women Equity Label | Label für Gleichstellung im Beruf",
        description:
          "WEL (Women Equity Label) ist das Label für berufliche Gleichstellung von Frauen und Männern. Analyse, Zertifizierung und Begleitung von Unternehmen.",
      },
      sv: {
        title: "WEL – Women Equity Label | Märkning för jämställdhet i arbetslivet",
        description:
          "WEL (Women Equity Label) är märkningen för jämställdhet i arbetslivet. Kartläggning, certifiering och stöd för organisationer.",
      },
    },
  },
  {
    path: "/methodologie",
    meta: {
      fr: {
        title: "Méthodologie du label égalité femmes-hommes | WEL",
        description:
          "4 piliers, 3 étapes et 3 ans d'accompagnement : une méthodologie exigeante, ajustée aux priorités RH, pour l'égalité professionnelle femmes-hommes.",
      },
      en: {
        title: "Gender equality label methodology | WEL",
        description:
          "4 pillars, 3 steps and 3 years of support: a demanding methodology, tailored to HR priorities, for workplace gender equality.",
      },
      es: {
        title: "Metodología del sello de igualdad mujeres-hombres | WEL",
        description:
          "4 pilares, 3 etapas y 3 años de acompañamiento: una metodología exigente, ajustada a las prioridades de RR. HH., para la igualdad profesional.",
      },
      de: {
        title: "Methodik des Gleichstellungslabels | WEL",
        description:
          "4 Säulen, 3 Schritte und 3 Jahre Begleitung: eine anspruchsvolle Methodik, abgestimmt auf HR-Prioritäten, für die berufliche Gleichstellung.",
      },
      sv: {
        title: "Metodik för jämställdhetsmärkningen | WEL",
        description:
          "4 pelare, 3 steg och 3 års stöd: en krävande metodik, anpassad efter HR-prioriteringarna, för jämställdhet i arbetslivet.",
      },
    },
  },
  {
    path: "/eligibilite",
    meta: {
      fr: {
        title: "Test d'éligibilité au label égalité femmes-hommes | WEL",
        description:
          "Votre entreprise est-elle prête pour le label WEL ? Répondez à quelques questions sur les 4 piliers et recevez un premier rapport d'éligibilité.",
      },
      en: {
        title: "Eligibility test for the gender equality label | WEL",
        description:
          "Is your company ready for the WEL label? Answer a few questions on the 4 pillars and receive a first eligibility report.",
      },
      es: {
        title: "Test de elegibilidad al sello de igualdad | WEL",
        description:
          "¿Está su empresa preparada para el sello WEL? Responda a unas preguntas sobre los 4 pilares y reciba un primer informe de elegibilidad.",
      },
      de: {
        title: "Eignungstest für das Gleichstellungslabel | WEL",
        description:
          "Ist Ihr Unternehmen bereit für das WEL-Label? Beantworten Sie einige Fragen zu den 4 Säulen und erhalten Sie einen ersten Eignungsbericht.",
      },
      sv: {
        title: "Behörighetstest för jämställdhetsmärkningen | WEL",
        description:
          "Är ditt företag redo för WEL-märkningen? Svara på några frågor om de 4 pelarna och få en första behörighetsrapport.",
      },
    },
  },
  {
    path: "/entreprises-labellisees",
    meta: {
      fr: {
        title: "Entreprises labellisées WEL – égalité femmes-hommes | WEL",
        description:
          "Valeuriad, Mobiapps, Kanoma, la Cité des Congrès de Nantes, Prolaser, Exponantes : découvrez les entreprises labellisées WEL et leurs témoignages vidéo.",
      },
      en: {
        title: "WEL certified companies – gender equality | WEL",
        description:
          "Valeuriad, Mobiapps, Kanoma, La Cité des Congrès de Nantes, Prolaser, Exponantes: discover the WEL certified companies and their video testimonials.",
      },
      es: {
        title: "Empresas certificadas WEL – igualdad mujeres-hombres | WEL",
        description:
          "Valeuriad, Mobiapps, Kanoma, La Cité des Congrès de Nantes, Prolaser, Exponantes: descubra las empresas certificadas WEL y sus testimonios en vídeo.",
      },
      de: {
        title: "WEL-zertifizierte Unternehmen – Gleichstellung | WEL",
        description:
          "Valeuriad, Mobiapps, Kanoma, La Cité des Congrès de Nantes, Prolaser, Exponantes: die WEL-zertifizierten Unternehmen und ihre Video-Erfahrungsberichte.",
      },
      sv: {
        title: "WEL-certifierade företag – jämställdhet | WEL",
        description:
          "Valeuriad, Mobiapps, Kanoma, La Cité des Congrès de Nantes, Prolaser, Exponantes: upptäck de WEL-certifierade företagen och deras videovittnesmål.",
      },
    },
  },
  {
    path: "/contact",
    meta: {
      fr: {
        title: "Contact – label égalité professionnelle | WEL",
        description:
          "Un projet de labellisation, de formation ou de conférence sur l'égalité femmes-hommes ? Écrivez-nous, notre équipe vous recontacte rapidement.",
      },
      en: {
        title: "Contact – workplace equality label | WEL",
        description:
          "A certification, training or talk project on gender equality? Write to us and our team will get back to you shortly.",
      },
      es: {
        title: "Contacto – sello de igualdad profesional | WEL",
        description:
          "¿Un proyecto de certificación, formación o conferencia sobre igualdad entre mujeres y hombres? Escríbanos y nuestro equipo le responderá rápidamente.",
      },
      de: {
        title: "Kontakt – Label für berufliche Gleichstellung | WEL",
        description:
          "Ein Zertifizierungs-, Schulungs- oder Vortragsprojekt zur Gleichstellung von Frauen und Männern? Schreiben Sie uns, unser Team meldet sich rasch.",
      },
      sv: {
        title: "Kontakt – märkning för jämställdhet i arbetslivet | WEL",
        description:
          "Ett projekt för märkning, utbildning eller föreläsning om jämställdhet mellan kvinnor och män? Skriv till oss, så återkommer vårt team snabbt.",
      },
    },
  },
  {
    path: "/mentions-legales",
    meta: {
      fr: {
        title: "Mentions légales | WEL",
        description:
          "Mentions légales du site Women Equity Label : éditeur, propriété intellectuelle, données personnelles, cookies et droit applicable.",
      },
      en: {
        title: "Legal notice | WEL",
        description:
          "Legal notice for the Women Equity Label website: publisher, hosting, intellectual property, personal data, cookies and applicable law.",
      },
      es: {
        title: "Aviso legal | WEL",
        description:
          "Aviso legal del sitio Women Equity Label: editor, alojamiento, propiedad intelectual, datos personales, cookies y derecho aplicable.",
      },
      de: {
        title: "Impressum | WEL",
        description:
          "Impressum der Website Women Equity Label: Herausgeber, Hosting, geistiges Eigentum, personenbezogene Daten, Cookies und anwendbares Recht.",
      },
      sv: {
        title: "Juridisk information | WEL",
        description:
          "Juridisk information för webbplatsen Women Equity Label: utgivare, webbhotell, immateriella rättigheter, personuppgifter, cookies och tillämplig lag.",
      },
    },
  },
  {
    path: "/politique-confidentialite",
    meta: {
      fr: {
        title: "Politique de confidentialité | WEL – Women Equity Label",
        description:
          "Politique de confidentialité de WEL : données collectées, finalités du traitement, durée de conservation et droits des utilisateurs.",
      },
      en: {
        title: "Privacy policy | WEL – Women Equity Label",
        description:
          "WEL privacy policy: data collected, purposes of processing, retention periods and user rights.",
      },
      es: {
        title: "Política de privacidad | WEL – Women Equity Label",
        description:
          "Política de privacidad de WEL: datos recogidos, finalidades del tratamiento, plazos de conservación y derechos de los usuarios.",
      },
      de: {
        title: "Datenschutzerklärung | WEL – Women Equity Label",
        description:
          "Datenschutzerklärung von WEL: erhobene Daten, Zwecke der Verarbeitung, Speicherdauer und Rechte der Nutzerinnen und Nutzer.",
      },
      sv: {
        title: "Integritetspolicy | WEL – Women Equity Label",
        description:
          "WEL:s integritetspolicy: insamlade uppgifter, ändamål med behandlingen, lagringstid och användarnas rättigheter.",
      },
    },
  },
  {
    path: "/gestion-cookies",
    meta: {
      fr: {
        title: "Gestion des cookies | WEL – Women Equity Label",
        description:
          "Gestion des cookies sur womenequitylabel.fr : cookies utilisés, finalités et modalités de paramétrage de vos préférences.",
      },
      en: {
        title: "Cookie settings | WEL – Women Equity Label",
        description:
          "Cookie management on womenequitylabel.fr: cookies used, purposes and how to set your preferences.",
      },
      es: {
        title: "Gestión de cookies | WEL – Women Equity Label",
        description:
          "Gestión de cookies en womenequitylabel.fr: cookies utilizadas, finalidades y cómo configurar sus preferencias.",
      },
      de: {
        title: "Cookie-Verwaltung | WEL – Women Equity Label",
        description:
          "Cookie-Verwaltung auf womenequitylabel.fr: verwendete Cookies, Zwecke und Einstellung Ihrer Präferenzen.",
      },
      sv: {
        title: "Hantering av cookies | WEL – Women Equity Label",
        description:
          "Hantering av cookies på womenequitylabel.fr: cookies som används, ändamål och hur du ställer in dina preferenser.",
      },
    },
  },
  frOnly(
    "/benchmark",
    "Benchmark égalité femmes-hommes : se situer | WEL",
    "Situez votre entreprise face à son secteur ou mesurez les pratiques de votre réseau : un benchmark égalité femmes-hommes pour cibler vos actions.",
    { title: "Gender equality benchmark: see where you stand | WEL",
      description: "Position your company against its sector or measure practices across your network: a gender equality benchmark to target your actions." },
    { title: "Benchmark de igualdad entre mujeres y hombres | WEL",
      description: "Sitúe su empresa frente a su sector o mida las prácticas de su red: un benchmark de igualdad entre mujeres y hombres para orientar sus acciones." },
    { title: "Benchmark zur Gleichstellung von Frauen und Männern | WEL",
      description: "Verorten Sie Ihr Unternehmen gegenüber seiner Branche oder messen Sie die Praktiken Ihres Netzwerks: ein Gleichstellungs-Benchmark für gezielte Maßnahmen." },
    { title: "Benchmark för jämställdhet mellan kvinnor och män | WEL",
      description: "Se var ditt företag står i sin bransch eller mät praxis i ditt nätverk: en jämställdhetsbenchmark för att rikta dina åtgärder rätt." }
  ),
  frOnly(
    "/conseil",
    "Conseil en égalité professionnelle femmes-hommes | WEL",
    "Accord égalité, transparence salariale, mixité des postes de direction, prévention du sexisme : des missions de conseil ciblées sur vos enjeux.",
    { title: "Workplace gender equality consulting | WEL",
      description: "Equality agreement, pay transparency, gender balance in senior leadership, prevention of sexism: consulting engagements focused on your issues." },
    { title: "Consultoría en igualdad profesional | WEL",
      description: "Acuerdo de igualdad, transparencia salarial, mujeres en puestos de dirección, prevención del sexismo: misiones de consultoría centradas en sus retos." },
    { title: "Beratung zur beruflichen Gleichstellung | WEL",
      description: "Gleichstellungsvereinbarung, Entgelttransparenz, Frauen in Führungspositionen, Prävention von Sexismus: Beratungsprojekte zu Ihren Themen." },
    { title: "Rådgivning inom jämställdhet i arbetslivet | WEL",
      description: "Jämställdhetsavtal, lönetransparens, kvinnor i ledande befattningar, förebyggande av sexism: rådgivningsuppdrag inriktade på dina frågor." }
  ),
  frOnly(
    "/formations",
    "Formations égalité femmes-hommes et sexisme | WEL",
    "Formations, ateliers et jeux pour sensibiliser vos équipes : sexisme ordinaire, référent·e harcèlement, biais, santé des femmes, parentalité.",
    { title: "Gender equality and sexism training | WEL",
      description: "Training, workshops and games to raise awareness among your teams: everyday sexism, harassment officers, bias, women's health, parenthood." },
    { title: "Formaciones en igualdad y sexismo | WEL",
      description: "Formaciones, talleres y juegos para sensibilizar a sus equipos: sexismo cotidiano, referente de acoso, sesgos, salud de las mujeres, parentalidad." },
    { title: "Schulungen zu Gleichstellung und Sexismus | WEL",
      description: "Schulungen, Workshops und Spiele zur Sensibilisierung Ihrer Teams: Alltagssexismus, Belästigung, Vorurteile, Frauengesundheit, Elternschaft." },
    { title: "Utbildningar om jämställdhet och sexism | WEL",
      description: "Utbildningar, workshoppar och spel för dina team: vardagssexism, kontaktperson för trakasserier, fördomar, kvinnors hälsa, föräldraskap." }
  ),
  frOnly(
    "/formations/sexisme-ordinaire",
    "Formation sexisme ordinaire en entreprise | WEL",
    "Repérer les comportements sexistes banalisés, comprendre leurs effets et savoir réagir : une formation sur le sexisme ordinaire pour vos équipes.",
    { title: "Everyday sexism training for companies | WEL",
      description: "Spot normalised sexist behaviours, understand their effects and know how to react: everyday sexism training for your teams." },
    { title: "Formación sobre sexismo cotidiano en la empresa | WEL",
      description: "Detectar los comportamientos sexistas normalizados, comprender sus efectos y saber reaccionar: una formación sobre el sexismo cotidiano para sus equipos." },
    { title: "Schulung Alltagssexismus im Unternehmen | WEL",
      description: "Normalisierte sexistische Verhaltensweisen erkennen, ihre Auswirkungen verstehen und reagieren können: eine Schulung zum Alltagssexismus für Ihre Teams." },
    { title: "Utbildning om vardagssexism i företag | WEL",
      description: "Upptäcka normaliserade sexistiska beteenden, förstå deras effekter och kunna reagera: en utbildning om vardagssexism för dina team." }
  ),
  frOnly(
    "/formations/referent-harcelement",
    "Formation référent·e harcèlement sexuel | WEL",
    "Maîtriser son rôle de référent·e harcèlement sexuel et agissements sexistes, et adopter les bons réflexes face à un signalement.",
    { title: "Sexual harassment officer training | WEL",
      description: "Master your role as officer for sexual harassment and sexist behaviour, and adopt the right reflexes when a report is made." },
    { title: "Formación para referentes de acoso sexual | WEL",
      description: "Dominar la función de referente de acoso sexual y conductas sexistas, y adoptar los reflejos adecuados ante una denuncia." },
    { title: "Schulung Ansprechperson bei sexueller Belästigung | WEL",
      description: "Die Rolle als Ansprechperson bei sexueller Belästigung und sexistischem Verhalten beherrschen und bei einer Meldung richtig reagieren." },
    { title: "Utbildning Kontaktperson för sexuella trakasserier | WEL",
      description: "Behärska rollen som kontaktperson för sexuella trakasserier och sexistiska handlingar, och ha rätt reflexer vid en anmälan." }
  ),
  frOnly(
    "/formations/handicaps-invisibles-sante-mentale",
    "Formation handicaps invisibles et santé mentale | WEL",
    "Comprendre pourquoi handicaps invisibles et troubles de santé mentale restent moins repérés chez les femmes, et leurs effets au travail.",
    { title: "Invisible disabilities and mental health training | WEL",
      description: "Understand why invisible disabilities and mental health disorders remain less often identified in women, and their effects at work." },
    { title: "Formación: discapacidades invisibles y salud mental | WEL",
      description: "Comprender por qué las discapacidades invisibles y los trastornos de salud mental se detectan menos en las mujeres, y sus efectos en el trabajo." },
    { title: "Unsichtbare Behinderungen & psychische Gesundheit | WEL",
      description: "Verstehen, warum unsichtbare Behinderungen und psychische Störungen bei Frauen seltener erkannt werden, und welche Folgen das bei der Arbeit hat." },
    { title: "Osynliga funktionsnedsättningar & psykisk hälsa | WEL",
      description: "Förstå varför osynliga funktionsnedsättningar och psykisk ohälsa upptäcks mer sällan hos kvinnor, och vilka effekter det får i arbetet." }
  ),
  frOnly(
    "/formations/leadership-au-feminin",
    "Formation leadership au féminin | WEL",
    "Affirmer son leadership, gagner en visibilité et dépasser les freins à l'évolution professionnelle : une formation pour les femmes en poste.",
    { title: "Women's leadership training | WEL",
      description: "Assert your leadership, gain visibility and overcome the obstacles to career development: training for women in work." },
    { title: "Formación en liderazgo femenino | WEL",
      description: "Afirmar su liderazgo, ganar visibilidad y superar los frenos a la evolución profesional: una formación para mujeres en activo." },
    { title: "Schulung Weibliche Führung | WEL",
      description: "Die eigene Führungsrolle behaupten, Sichtbarkeit gewinnen und Hindernisse für die berufliche Entwicklung überwinden: eine Schulung für berufstätige Frauen." },
    { title: "Utbildning Kvinnligt ledarskap | WEL",
      description: "Stärka sitt ledarskap, bli mer synlig och övervinna hindren för yrkesmässig utveckling: en utbildning för yrkesverksamma kvinnor." }
  ),
  frOnly(
    "/formations/biais-inconscients",
    "Formation biais inconscients pour managers | WEL",
    "Recrutement, évaluation, promotion : une formation pour repérer les biais inconscients qui influencent les décisions des managers.",
    { title: "Unconscious bias training for managers | WEL",
      description: "Recruitment, appraisal, promotion: training to spot the unconscious biases that influence managers' decisions." },
    { title: "Formación en sesgos inconscientes para managers | WEL",
      description: "Contratación, evaluación, promoción: una formación para detectar los sesgos inconscientes que influyen en las decisiones de los managers." },
    { title: "Schulung Unbewusste Vorurteile für Führungskräfte | WEL",
      description: "Recruiting, Beurteilung, Beförderung: eine Schulung, um die unbewussten Vorurteile zu erkennen, die Entscheidungen von Führungskräften beeinflussen." },
    { title: "Utbildning Omedvetna fördomar för chefer | WEL",
      description: "Rekrytering, bedömning, befordran: en utbildning för att upptäcka de omedvetna fördomar som påverkar chefers beslut." }
  ),
  frOnly(
    "/formations/place-des-hommes",
    "Égalité femmes-hommes : quelle place pour les hommes ? | WEL",
    "Une formation pour faire de l'égalité professionnelle un projet collectif, porté par les femmes comme par les hommes de l'entreprise.",
    { title: "Gender equality: what place for men? | WEL",
      description: "Training to make workplace equality a collective project, driven by the women and the men of the company alike." },
    { title: "Igualdad: ¿qué lugar para los hombres? | WEL",
      description: "Una formación para hacer de la igualdad profesional un proyecto colectivo, impulsado tanto por las mujeres como por los hombres de la empresa." },
    { title: "Gleichstellung: Welcher Platz für die Männer? | WEL",
      description: "Eine Schulung, um berufliche Gleichstellung zu einem gemeinsamen Projekt zu machen, getragen von Frauen wie von Männern im Unternehmen." },
    { title: "Jämställdhet: vilken plats har männen? | WEL",
      description: "En utbildning för att göra jämställdhet i arbetslivet till ett gemensamt projekt, som bärs av både kvinnor och män i företaget." }
  ),
  frOnly(
    "/formations/cartes-sur-table",
    "Jeu Cartes sur table : parlons sexisme ! | WEL",
    "Notre jeu phare en 30 minutes : qualifier des situations sexistes du quotidien et trouver les bons réflexes, en équipe.",
    { title: "Cards on the table game: let's talk about sexism! | WEL",
      description: "Our flagship game in 30 minutes: characterise everyday sexist situations and find the right reflexes, as a team." },
    { title: "Juego Cartas sobre la mesa: ¡hablemos de sexismo! | WEL",
      description: "Nuestro juego estrella en 30 minutos: calificar situaciones sexistas cotidianas y encontrar los reflejos adecuados, en equipo." },
    { title: "Spiel Karten auf den Tisch: Reden wir über Sexismus! | WEL",
      description: "Unser wichtigstes Spiel in 30 Minuten: sexistische Alltagssituationen einordnen und im Team die richtigen Reflexe finden." },
    { title: "Spelet Korten på bordet: låt oss prata sexism! | WEL",
      description: "Vårt främsta spel på 30 minuter: bedöma sexistiska vardagssituationer och hitta rätt reflexer, i lag." }
  ),
  frOnly(
    "/formations/quiz-buzzer",
    "Quiz buzzer égalité femmes-hommes | WEL",
    "En équipes, buzzer en main : un quiz pour faire tomber les idées reçues sur l'égalité femmes-hommes, dans la bonne humeur.",
    { title: "Gender equality buzzer quiz | WEL",
      description: "In teams, buzzer in hand: a quiz to dispel preconceived ideas about gender equality, in good spirits." },
    { title: "Quiz con pulsador sobre igualdad | WEL",
      description: "Por equipos, pulsador en mano: un quiz para derribar las ideas preconcebidas sobre la igualdad entre mujeres y hombres, con buen humor." },
    { title: "Buzzer-Quiz zur Gleichstellung | WEL",
      description: "In Teams, den Buzzer in der Hand: ein Quiz, das Vorurteile zur Gleichstellung von Frauen und Männern in guter Stimmung abbaut." },
    { title: "Buzzerquiz om jämställdhet | WEL",
      description: "I lag, med buzzern i handen: ett quiz som får fördomarna om jämställdhet mellan kvinnor och män att falla, under glada former." }
  ),
  frOnly(
    "/formations/cartes-a-gratter",
    "Cartes à gratter égalité femmes-hommes | WEL",
    "Des cartes à gratter pour déconstruire les idées reçues, sur le thème de votre choix : en animation WEL ou en libre-service.",
    { title: "Gender equality scratch cards | WEL",
      description: "Scratch cards to deconstruct preconceived ideas, on the theme of your choice: facilitated by WEL or self-service." },
    { title: "Tarjetas rasca sobre igualdad | WEL",
      description: "Tarjetas rasca para desmontar las ideas preconcebidas, sobre el tema que usted elija: dinamizadas por WEL o en autoservicio." },
    { title: "Rubbelkarten zur Gleichstellung | WEL",
      description: "Rubbelkarten, um Vorurteile abzubauen, zum Thema Ihrer Wahl: von WEL moderiert oder zur Selbstbedienung." },
    { title: "Skraplotter om jämställdhet | WEL",
      description: "Skraplotter för att bryta ner fördomar, om det tema du väljer: som aktivitet ledd av WEL eller som självbetjäning." }
  ),
  frOnly(
    "/formations/oser-ou-ne-pas-oser",
    "Quiz « Oser ou ne pas oser ? » | WEL",
    "5 situations professionnelles, des réponses anonymes et un débriefing collectif pour parler d'égalité en toute franchise.",
    { title: "“To dare or not to dare?” quiz | WEL",
      description: "5 professional situations, anonymous answers and a group debrief to talk about equality with complete frankness." },
    { title: "Quiz «¿Atreverse o no atreverse?» | WEL",
      description: "5 situaciones profesionales, respuestas anónimas y una puesta en común colectiva para hablar de igualdad con total franqueza." },
    { title: "Quiz „Wagen oder nicht wagen?“ | WEL",
      description: "5 berufliche Situationen, anonyme Antworten und eine gemeinsame Nachbesprechung, um ganz offen über Gleichstellung zu sprechen." },
    { title: "Quiz ”Våga eller inte våga?” | WEL",
      description: "5 yrkessituationer, anonyma svar och en gemensam genomgång för att tala helt öppet om jämställdhet." }
  ),
  frOnly(
    "/formations/escape-game",
    "Escape game sexisme ordinaire en entreprise | WEL",
    "Un escape game en équipe pour décoder les situations de sexisme ordinaire et trouver ensemble les bonnes réponses.",
    { title: "Everyday sexism escape game for companies | WEL",
      description: "A team escape game to decode situations of everyday sexism and find the right responses together." },
    { title: "Escape game sobre sexismo cotidiano en la empresa | WEL",
      description: "Un escape game en equipo para descifrar las situaciones de sexismo cotidiano y encontrar juntos las respuestas adecuadas." },
    { title: "Escape Game Alltagssexismus im Unternehmen | WEL",
      description: "Ein Escape Game im Team, um Situationen von Alltagssexismus zu entschlüsseln und gemeinsam die richtigen Antworten zu finden." },
    { title: "Escape game om vardagssexism i företag | WEL",
      description: "Ett escape game i lag för att avkoda situationer med vardagssexism och tillsammans hitta de rätta svaren." }
  ),
  frOnly(
    "/formations/theatre-forum",
    "Théâtre-forum sexisme ordinaire | WEL",
    "Une scène de sexisme ordinaire jouée, puis rejouée par le public pour en changer la fin. Avec l'agence Ça fait sens.",
    { title: "Forum theatre on everyday sexism | WEL",
      description: "A scene of everyday sexism is performed, then replayed by the audience to change its ending. With the agency Ça fait sens." },
    { title: "Teatro foro sobre sexismo cotidiano | WEL",
      description: "Una escena de sexismo cotidiano representada y, después, representada de nuevo por el público para cambiar su final. Con la agencia Ça fait sens." },
    { title: "Forumtheater zum Alltagssexismus | WEL",
      description: "Eine Szene von Alltagssexismus wird gespielt und dann vom Publikum erneut gespielt, um ihr Ende zu ändern. Mit der Agentur Ça fait sens." },
    { title: "Forumteater om vardagssexism | WEL",
      description: "En scen med vardagssexism spelas upp, och spelas sedan om av publiken för att ändra slutet. Med byrån Ça fait sens." }
  ),
  frOnly(
    "/formations/sante-des-femmes",
    "Atelier santé des femmes au travail | WEL",
    "Endométriose, ménopause, andropause : des repères pour en parler au travail et trouver des appuis, dans le respect de la vie privée.",
    { title: "Women's health at work workshop | WEL",
      description: "Endometriosis, menopause, andropause: reference points for talking about them at work and finding support, while respecting privacy." },
    { title: "Taller de salud de las mujeres en el trabajo | WEL",
      description: "Endometriosis, menopausia, andropausia: referencias para hablar de ello en el trabajo y encontrar apoyos, respetando la vida privada." },
    { title: "Workshop Frauengesundheit bei der Arbeit | WEL",
      description: "Endometriose, Wechseljahre, Andropause: Orientierung, um bei der Arbeit darüber zu sprechen und Unterstützung zu finden, unter Wahrung der Privatsphäre." },
    { title: "Workshop om kvinnors hälsa i arbetet | WEL",
      description: "Endometrios, klimakteriet, andropaus: vägledning för att tala om det i arbetet och hitta stöd, med respekt för privatlivet." }
  ),
  frOnly(
    "/formations/jeu-handicaps-invisibles",
    "Jeu des handicaps invisibles | WEL",
    "Un jeu coopératif, conçu avec Ça fait sens, pour comprendre pourquoi les handicaps invisibles passent plus inaperçus chez les femmes.",
    { title: "The invisible disabilities game | WEL",
      description: "A cooperative game, designed with Ça fait sens, to understand why invisible disabilities go unnoticed more often in women." },
    { title: "Juego de las discapacidades invisibles | WEL",
      description: "Un juego cooperativo, diseñado con Ça fait sens, para comprender por qué las discapacidades invisibles pasan más desapercibidas en las mujeres." },
    { title: "Spiel der unsichtbaren Behinderungen | WEL",
      description: "Ein kooperatives Spiel, konzipiert mit Ça fait sens, um zu verstehen, warum unsichtbare Behinderungen bei Frauen häufiger unbemerkt bleiben." },
    { title: "Spelet om osynliga funktionsnedsättningar | WEL",
      description: "Ett samarbetsspel, utformat med Ça fait sens, för att förstå varför osynliga funktionsnedsättningar oftare går obemärkta förbi hos kvinnor." }
  ),
  frOnly(
    "/formations/duerp-genre",
    "DUERP genré : intégrer le genre aux risques | WEL",
    "Intégrer les risques propres aux femmes et aux hommes dans votre document unique d'évaluation des risques professionnels (DUERP).",
    { title: "Gender-sensitive DUERP: gender in risk assessment | WEL",
      description: "Integrate the risks specific to women and to men into your DUERP, the mandatory French occupational risk assessment document." },
    { title: "DUERP con perspectiva de género | WEL",
      description: "Integrar los riesgos propios de las mujeres y de los hombres en su DUERP, el documento único francés de evaluación de riesgos laborales." },
    { title: "Geschlechtersensibles DUERP | WEL",
      description: "Die spezifischen Risiken für Frauen und Männer in Ihr DUERP integrieren, das in Frankreich vorgeschriebene Dokument zur Gefährdungsbeurteilung." },
    { title: "Könsmedvetet DUERP: kön i riskbedömningen | WEL",
      description: "Integrera de risker som är specifika för kvinnor och för män i ditt DUERP, det i Frankrike obligatoriska dokumentet för riskbedömning i arbetet." }
  ),
  frOnly(
    "/formations/parentalite",
    "Formation parentalité en entreprise | WEL",
    "PMA, adoption, coparentalité, deuil périnatal, place des pères : la diversité des parcours de parentalité et les bons réflexes en entreprise.",
    { title: "Parenthood in the workplace training | WEL",
      description: "Assisted reproduction, adoption, co-parenting, perinatal bereavement, the place of fathers: the diversity of paths to parenthood and the right reflexes at work." },
    { title: "Formación sobre parentalidad en la empresa | WEL",
      description: "Reproducción asistida, adopción, coparentalidad, duelo perinatal, lugar de los padres: la diversidad de las trayectorias y los reflejos adecuados." },
    { title: "Schulung Elternschaft im Unternehmen | WEL",
      description: "Kinderwunschbehandlung, Adoption, Co-Elternschaft, perinatale Trauer, Rolle der Väter: die Vielfalt der Wege in die Elternschaft und die richtigen Reflexe." },
    { title: "Utbildning om föräldraskap i företag | WEL",
      description: "Assisterad befruktning, adoption, delat föräldraskap, perinatal sorg, pappornas plats: mångfalden av vägar till föräldraskap och rätt reflexer." }
  ),
  frOnly(
    "/formations/equilibre-des-temps-de-vie",
    "Formation équilibre des temps de vie | WEL",
    "Télétravail, retour de congé, rôle d'aidant·e, charge mentale : poser ses limites et connaître ses droits pour concilier vie pro et perso.",
    { title: "Work-life balance training | WEL",
      description: "Remote working, return from leave, the role of carer, mental load: set your limits and know your rights to balance work and personal life." },
    { title: "Formación en equilibrio de los tiempos de vida | WEL",
      description: "Teletrabajo, regreso del permiso, papel de persona cuidadora, carga mental: poner límites y conocer sus derechos para conciliar vida profesional y personal." },
    { title: "Schulung Work-Life-Balance | WEL",
      description: "Homeoffice, Rückkehr aus der Auszeit, Pflege von Angehörigen, Mental Load: Grenzen setzen und die eigenen Rechte kennen, um Beruf und Privates zu vereinbaren." },
    { title: "Utbildning Balans mellan arbete och privatliv | WEL",
      description: "Distansarbete, återgång efter ledighet, anhörigvård, mental belastning: sätta sina gränser och känna till sina rättigheter för att förena jobb och privatliv." }
  ),
  frOnly(
    "/formations/autonomie-financiere",
    "Formation autonomie financière des femmes | WEL",
    "Temps partiel, congés, séparation : ce qui pèse sur la trajectoire financière et la future pension des salariées, et vers qui se tourner.",
    { title: "Women's financial independence training | WEL",
      description: "Part-time work, leave, separation: what weighs on female employees' financial trajectory and future pension, and who to turn to." },
    { title: "Formación en autonomía financiera de las mujeres | WEL",
      description: "Tiempo parcial, permisos, separación: lo que pesa sobre la trayectoria financiera y la futura pensión de las trabajadoras, y a quién dirigirse." },
    { title: "Schulung Finanzielle Unabhängigkeit von Frauen | WEL",
      description: "Teilzeit, Auszeiten, Trennung: was die finanzielle Laufbahn und die künftige Rente von Arbeitnehmerinnen belastet und an wen man sich wenden kann." },
    { title: "Utbildning Kvinnors ekonomiska självständighet | WEL",
      description: "Deltid, ledigheter, separation: det som tynger kvinnliga anställdas ekonomiska bana och framtida pension, och vart man kan vända sig." }
  ),
  frOnly(
    "/conferences",
    "Conférences égalité professionnelle en entreprise | WEL",
    "Des conférences interactives sur mesure, de 1 h à 1 h 30, animées par Eugénie Druart et des expert·es de l'égalité femmes-hommes.",
    { title: "Workplace equality talks for companies | WEL",
      description: "Tailor-made interactive talks, from 1h to 1h30, led by Eugénie Druart and experts in gender equality." },
    { title: "Conferencias de igualdad profesional en la empresa | WEL",
      description: "Conferencias interactivas a medida, de 1 h a 1 h 30, impartidas por Eugénie Druart y por ponentes expertos en igualdad entre mujeres y hombres." },
    { title: "Vorträge zur beruflichen Gleichstellung | WEL",
      description: "Maßgeschneiderte interaktive Vorträge von 1 Std. bis 1 Std. 30 Min., gehalten von Eugénie Druart und Fachleuten für die Gleichstellung von Frauen und Männern." },
    { title: "Föreläsningar om jämställdhet i arbetslivet | WEL",
      description: "Skräddarsydda interaktiva föreläsningar på 1 tim till 1 tim 30 min, som hålls av Eugénie Druart och experter på jämställdhet mellan kvinnor och män." }
  ),
  frOnly(
    "/ressources",
    "Ressources égalité professionnelle femmes-hommes | WEL",
    "Articles, décryptages, Guide de la parentalité et IPEP® : des ressources pour faire progresser l'égalité femmes-hommes dans votre organisation.",
    { title: "Workplace gender equality resources | WEL",
      description: "Articles, analysis, Parenthood guide and IPEP®: resources to advance gender equality in your organisation." },
    { title: "Recursos sobre igualdad profesional | WEL",
      description: "Artículos, análisis, Guía de la parentalidad e IPEP®: recursos para hacer progresar la igualdad entre mujeres y hombres en su organización." },
    { title: "Ressourcen zur beruflichen Gleichstellung | WEL",
      description: "Artikel, Analysen, Leitfaden zur Elternschaft und IPEP®: Ressourcen, um die Gleichstellung von Frauen und Männern in Ihrer Organisation voranzubringen." },
    { title: "Resurser om jämställdhet i arbetslivet | WEL",
      description: "Artiklar, analyser, föräldraskapsguide och IPEP®: resurser för att främja jämställdhet mellan kvinnor och män i din organisation." }
  ),
  frOnly(
    "/ressources/directive-transparence-salariale",
    "Directive transparence salariale : où en est la France ? | WEL",
    "Projet de loi n° 944, fin de l'Index égalité, sept indicateurs, droit à l'information : le point sur la transparence salariale et les chantiers à lancer.",
    { title: "Pay transparency directive: where does France stand? | WEL",
      description: "Bill no. 944, the end of the Index égalité, seven indicators, right to information: an update on pay transparency and the work to get under way." },
    { title: "Directiva de transparencia salarial: Francia | WEL",
      description: "Proyecto de ley n.º 944, fin del Index égalité, siete indicadores, derecho a la información: balance de la transparencia salarial en Francia." },
    { title: "Entgelttransparenzrichtlinie: Wo steht Frankreich? | WEL",
      description: "Gesetzentwurf Nr. 944, Ende des Index égalité, sieben Indikatoren, Auskunftsrecht: der Stand der Entgelttransparenz in Frankreich." },
    { title: "Lönetransparensdirektivet: var står Frankrike? | WEL",
      description: "Lagförslag nr 944, slutet för Index égalité, sju indikatorer, rätt till information: läget för lönetransparensen och de arbeten som behöver inledas." }
  ),
  frOnly(
    "/ressources/accord-egalite-professionnelle",
    "Accord égalité professionnelle : négocier et renouveler | WEL",
    "Obligations, domaines d'action, durée, plan d'action, pénalité de 1 % : la méthode pour négocier un premier accord égalité ou réussir son renouvellement.",
    { title: "Workplace equality agreement: negotiate and renew | WEL",
      description: "Obligations, areas of action, duration, action plan, 1% penalty: the method for negotiating a first equality agreement or renewing one successfully." },
    { title: "Acuerdo de igualdad: negociar y renovar | WEL",
      description: "Obligaciones, ámbitos de acción, duración, plan de acción, penalización del 1 %: el método para negociar o renovar un acuerdo de igualdad." },
    { title: "Gleichstellungsvereinbarung: verhandeln und erneuern | WEL",
      description: "Pflichten, Handlungsfelder, Laufzeit, Aktionsplan, Strafzahlung von 1 %: die Methode, um eine Gleichstellungsvereinbarung zu verhandeln oder zu erneuern." },
    { title: "Jämställdhetsavtal: förhandla och förnya | WEL",
      description: "Skyldigheter, åtgärdsområden, löptid, handlingsplan, sanktionsavgift på 1 %: metoden för att förhandla ett första jämställdhetsavtal eller förnya det." }
  ),
  frOnly(
    "/ressources/label-egalite-femmes-hommes",
    "Label égalité professionnelle : comment le choisir ? | WEL",
    "WEL, label Égalité AFNOR, GEEIS, EDGE : périmètre, exigences, durée, livrables. Les critères pour choisir le label égalité femmes-hommes adapté.",
    { title: "Workplace equality label: how to choose? | WEL",
      description: "WEL, AFNOR Égalité label, GEEIS, EDGE: scope, requirements, duration, deliverables. The criteria for choosing the right gender equality label." },
    { title: "Sello de igualdad profesional: ¿cómo elegirlo? | WEL",
      description: "WEL, sello Égalité AFNOR, GEEIS, EDGE: perímetro, exigencias, duración, entregables. Los criterios para elegir el sello de igualdad adecuado." },
    { title: "Gleichstellungslabel: Wie wählt man es aus? | WEL",
      description: "WEL, Label Égalité AFNOR, GEEIS, EDGE: Geltungsbereich, Anforderungen, Laufzeit, Ergebnisse. Die Kriterien für die Wahl des passenden Gleichstellungslabels." },
    { title: "Jämställdhetsmärkning: hur väljer man? | WEL",
      description: "WEL, Label Égalité AFNOR, GEEIS, EDGE: omfattning, krav, löptid, leveranser. Kriterierna för att välja den jämställdhetsmärkning som passar." }
  ),
  frOnly(
    "/ressources/sante-mentale-femmes-travail",
    "Santé mentale des femmes au travail : les leviers | WEL",
    "73 % des femmes ont connu un trouble de santé mentale lié au travail. Causes, coûts et six leviers d'action : les enseignements du webinar WEL x Ça fait sens.",
    { title: "Women's mental health at work: levers for action | WEL",
      description: "73% of women have experienced a work-related mental health disorder. Causes, costs and six levers for action: lessons from the WEL x Ça fait sens webinar." },
    { title: "Salud mental de las mujeres en el trabajo | WEL",
      description: "El 73 % de las mujeres ha sufrido un trastorno de salud mental ligado al trabajo. Causas, costes y seis palancas: el webinar WEL x Ça fait sens." },
    { title: "Psychische Gesundheit von Frauen bei der Arbeit | WEL",
      description: "73 % der Frauen haben eine arbeitsbedingte psychische Störung erlebt. Ursachen, Kosten und sechs Hebel: das Webinar WEL x Ça fait sens." },
    { title: "Kvinnors psykiska hälsa i arbetet: verktygen | WEL",
      description: "73 % av kvinnorna har upplevt psykisk ohälsa kopplad till arbetet. Orsaker, kostnader och sex verktyg för handling: webbinariet WEL x Ça fait sens." }
  ),
  frOnly(
    "/ressources/diagnostic-tardif-femmes-travail",
    "TDAH, autisme, endométriose : le diagnostic tardif | WEL",
    "Les femmes sont diagnostiquées des années plus tard pour le TDAH, l'autisme ou l'endométriose. Conséquences au travail et actions concrètes pour l'employeur.",
    { title: "ADHD, autism, endometriosis: late diagnosis | WEL",
      description: "Women are diagnosed years later for ADHD, autism or endometriosis. Consequences at work and concrete actions for the employer." },
    { title: "TDAH, autismo, endometriosis: diagnóstico tardío | WEL",
      description: "Las mujeres son diagnosticadas años más tarde de TDAH, autismo o endometriosis. Consecuencias en el trabajo y acciones concretas para el empleador." },
    { title: "ADHS, Autismus, Endometriose: die späte Diagnose | WEL",
      description: "Frauen erhalten die Diagnose ADHS, Autismus oder Endometriose Jahre später. Folgen bei der Arbeit und konkrete Maßnahmen für den Arbeitgeber." },
    { title: "Adhd, autism, endometrios: den sena diagnosen | WEL",
      description: "Kvinnor får diagnosen adhd, autism eller endometrios flera år senare. Följder i arbetet och konkreta åtgärder för arbetsgivaren." }
  ),
];

export interface PrerenderRoute {
  /** Route path inside the app, e.g. "/offres". */
  path: string;
  lang: Language;
  /** URL path including the language prefix, e.g. "/en/offres". */
  urlPath: string;
  title: string;
  description: string;
}

export const prerenderRoutes: PrerenderRoute[] = LANGUAGES.flatMap((lang) =>
  routeDefinitions.map((route) => ({
    path: route.path,
    lang,
    urlPath: `${langPrefix(lang)}${route.path === "/" ? "/" : route.path}`,
    title: route.meta[lang].title,
    description: route.meta[lang].description,
  }))
);

export { DEFAULT_LANGUAGE, LANGUAGES };
