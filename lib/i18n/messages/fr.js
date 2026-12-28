// Français — mêmes clés que en.js. « Forward Deployed Engineer » reste en anglais : c'est l'intitulé du poste.

const fr = {
  meta: {
    title: "Jean-Luc Luzemba — Forward Deployed Engineer",
    description:
      "Forward Deployed Engineer : agents LLM, systèmes data et SaaS livrés sur le site du client, avec des résultats mesurés.",
    pages: { services: "Services", resume: "CV", work: "Réalisations", contact: "Contact" },
  },

  nav: {
    links: { home: "Accueil", services: "Services", resume: "CV", work: "Réalisations", contact: "Contact" },
    hire: "Engagez-moi",
    language: "Langue",
    menu: "Menu",
  },

  home: {
    role: "Forward Deployed Engineer",
    hello: "Bonjour, je suis",
    intro:
      "Je m'intègre chez le client, je transforme son problème en logiciel et je le mets en production : agents LLM, systèmes data et SaaS. Chez Hag & Ink, le chiffre d'affaires mensuel a progressé de 143 % depuis la mise en service.",
    downloadCv: "Télécharger le CV",
  },

  stats: {
    years: "Années d'expérience",
    projects: "Projets GitHub",
    technologies: "Technologies en production",
    commits: "Commits de code",
    live: "En direct depuis GitHub (DearJohnLuke + RobustCode-Incorporated)",
  },

  services: [
    {
      title: "Agents IA & ingénierie GenAI",
      description:
        "Agents LLM et pipelines IA (voix, vidéo, documents, décisions) intégrés à vos systèmes, RAG sur vos propres données et connecteurs MCP vers vos outils, avec garde-fous, validation humaine et tests automatisés.",
    },
    {
      title: "Gestion de projets IT (CIT Projects)",
      description:
        "Planification, coordination et livraison de projets IT, avec un accent sur l'efficacité, la scalabilité et l'alignement des parties prenantes.",
    },
    {
      title: "Analyse de données & Business Intelligence",
      description:
        "Transformer des données brutes en informations exploitables grâce à SQL, Power BI et la modélisation de données, pour éclairer la prise de décision.",
    },
    {
      title: "Cybersécurité & analyse des risques",
      description:
        "Identifier les vulnérabilités, sécuriser les systèmes et appliquer les bonnes pratiques de cybersécurité pour protéger les infrastructures numériques.",
    },
    {
      title: "Développement d'applications web & mobiles",
      description:
        "Conception et développement d'applications web et mobiles évolutives, axées sur la performance, l'ergonomie et des architectures modernes.",
    },
  ],

  resume: {
    tabs: { experience: "Expérience", education: "Formation", skills: "Compétences", about: "À propos" },
    about: {
      title: "À propos de moi",
      description:
        "Forward Deployed Engineer : je travaille sur le site du client, je cartographie le fonctionnement réel de l'activité, puis je conçois, développe et mets en production le système de bout en bout — agents LLM, backends TypeScript/Python, PostgreSQL, web et mobile, cloud et CI/CD. Chaque projet est d'abord spécifié, prouvé par des tests automatisés et jugé sur des résultats mesurés.",
      info: [
        { fieldName: "Nom", fieldValue: "Jean-Luc Luzemba" },
        { fieldName: "Téléphone", fieldValue: "(+32) 467 613 480" },
        { fieldName: "Expérience", fieldValue: "5+ ans" },
        { fieldName: "Telegram", fieldValue: "John Luke Luzemba" },
        { fieldName: "Nationalité", fieldValue: "Congolais" },
        { fieldName: "E-mail", fieldValue: "jeanlucluzemba@robust-code.com" },
        { fieldName: "Mission de consultant", fieldValue: "Disponible" },
        { fieldName: "Langues", fieldValue: "Français, anglais, portugais" },
      ],
    },
    experience: {
      title: "Mon expérience",
      description:
        "Depuis novembre 2024, je dirige Robust Code : 11 déploiements clients, +143 % de chiffre d'affaires mensuel chez Hag & Ink depuis la mise en service, des produits évolutifs dont la première fonctionnalité est mise en service 1 à 2 jours ouvrables après la signature. Auparavant : des postes en TIC, cybersécurité et support au sein d'organisations internationales.",
      items: [
        {
          company: "Robust Code SARL — agents LLM, pipelines GenAI, SaaS",
          position: "Fondateur & Forward Deployed Engineer",
          duration: "2024 - aujourd'hui",
        },
        {
          company: "Agence des États-Unis pour le développement international (USAID)",
          position: "Consultant en cybersécurité",
          duration: "2023 - 2024",
        },
        {
          company: "Agence des États-Unis pour le développement international (USAID)",
          position: "Consultant technicien support",
          duration: "Novembre 2022 - 2023",
        },
        { company: "Caisse nationale de sécurité sociale", position: "Stagiaire", duration: "Juin 2022" },
        { company: "The-Way International", position: "Technicien support", duration: "2021 - 2022" },
        {
          company: "Freelance & bénévolat",
          position: "Développeur web, social media manager",
          duration: "2020 - 2021",
        },
      ],
    },
    education: {
      title: "Ma formation",
      description:
        "Je dispose d'une expertise pluridisciplinaire en management, cybersécurité, programmation et développement web.",
      viewCertificate: "Voir le certificat",
      items: [
        { institution: "Harvard University", degree: "Certification en programmation Python", duration: "2024", url: "https://certificates.cs50.io/85f34b4c-b0df-4581-85f3-b2e08d3b5dc7.pdf?size=letter" },
        { institution: "Google", degree: "Certification en cybersécurité", duration: "2023", url: "https://www.coursera.org/account/accomplishments/verify/MW4EBWYRQ2XY" },
        { institution: "Leadership Academia University", degree: "Bachelor en management stratégique" },
        { institution: "Université fédérale du Paraná", degree: "Certification en langue portugaise" },
        { institution: "Université fédérale du Paraná", degree: "Informatique (cursus non terminé)" },
        { institution: "Salesian Catholic Contracted", degree: "CESS", duration: "2016" },
      ],
    },
    skills: {
      title: "Mes compétences",
      description:
        "Agents LLM et pipelines GenAI (API Claude, Whisper, FFmpeg), RAG sur PostgreSQL (pgvector), MCP (Claude Code connecté à Neon, Vercel et GitHub au quotidien), backends TypeScript et Python, web et mobile, Docker, CI/CD et déploiement cloud.",
      names: {
        llm: "Agents LLM (API Claude)",
        rag: "RAG (pgvector + PostgreSQL)",
        mcp: "MCP (Model Context Protocol)",
        ffmpeg: "FFmpeg (pipelines vidéo)",
      },
    },
  },

  contact: {
    labels: { phone: "Téléphone", email: "E-mail", address: "Adresse" },
    address: "1000 Bruxelles, Belgique",
    title: "Travaillons ensemble",
    intro: "Au plaisir de découvrir votre prochain grand projet.",
    firstname: "Prénom",
    lastname: "Nom",
    email: "Adresse e-mail",
    phone: "Numéro de téléphone",
    selectService: "Choisissez un service",
    options: { ai: "Agents IA & GenAI", web: "Applications web & mobiles", data: "Analyse de données", it: "Projet IT", security: "Cybersécurité" },
    sending: "Envoi…",
    sent: "Merci, votre message a bien été envoyé. Je vous répondrai par e-mail.",
    sendAnother: "Envoyer un autre message",
    errors: {
      name: "Indiquez votre nom.",
      email: "Indiquez une adresse e-mail valide.",
      phone: "Ce numéro de téléphone semble incorrect.",
      message: "Votre message doit contenir au moins 10 caractères.",
    },
    unavailable: "Le message n'a pas pu être envoyé depuis le site.",
    rateLimited: "Trop de messages en peu de temps. Réessayez dans quelques minutes.",
    fallback: "L'envoyer avec votre messagerie",
    fallbackHint: "Votre message y est déjà rempli.",
    mailSubject: "Contact depuis jeanlucluzemba.tech",
    message: "Écrivez votre message ici.",
    send: "Envoyer le message",
  },

  work: {
    projectSuffix: "",
    capitalizeCategory: false,
    measured: "Résultats mesurés",
    live: "Projet en ligne",
    play: "Lire la vidéo de démo",
    github: "Dépôt GitHub",
    privateRepo: "Dépôt privé — présentation du code sur demande",
    privateBadge: "Dépôt privé",
    demoBadge: "Vidéo de démo",
    screenshot: "capture d'écran",
    allProjects: "Tous les projets",
    moreProjects: "Autres projets",
    moreIntro:
      "D'autres réalisations clients et internes de l'organisation GitHub Robust Code. Les dépôts privés sont marqués d'un cadenas ; présentation du code sur demande.",
  },

  // Traductions des projets de lib/projects.js, par numéro. Les champs absents gardent la valeur anglaise.
  projects: {
    "01": {
      category: "Déploiement client · Impact",
      title: "Hag & Ink — barbier & salon de tatouage, Kinshasa",
      description:
        "Déploiement sur site d'un système de réservation, de caisse, de paie et de reporting pour un barbier-tatoueur, puis migration vers notre produit salon sans perdre une seule vente.",
      proof: [
        "+143 % de chiffre d'affaires mensuel : 3 premiers mois complets après la mise en service (déc. 2024 – févr. 2025) vs août – oct. 2026",
        "+73 % de chiffre d'affaires sur un an (janv. – oct. 2026 vs janv. – oct. 2025) ; transactions mensuelles +74 %, équipe passée de 3 à 5 personnes",
        "2 402 ventes migrées et rapprochées au centime près, mois par mois ; migration + programme ambassadeur en 7 phases livrés en 1 jour",
        "Rapport de gestion mensuel généré en vidéo commentée par notre trésorier IA (JOHN), FR / EN",
      ],
    },
    "02": {
      category: "SaaS · Déploiement terrain",
      description:
        "Transformation de deux développements clients en un seul produit aux couleurs de chaque marque (site de réservation + agenda, caisse, paie, dépenses, stock), qui évolue avec chaque salon ; sa première fonctionnalité est mise en service 1 à 2 jours ouvrables après la signature.",
      proof: [
        "11 déploiements de salons en Belgique, en Suisse, en France et en RD Congo ; 2 clients payants",
        "Première fonctionnalité en service 1 à 2 jours ouvrables après la signature, puis livraisons par itérations",
        "0 double réservation possible : garanti par une contrainte d'exclusion PostgreSQL",
        "4 langues, 3 devises (EUR, USD, CHF), gestion des fuseaux horaires",
      ],
    },
    "03": {
      category: "Agents IA",
      description:
        "Conception d'un CRM commercial pour agences immobilières où des agents LLM qualifient chaque prospect, planifient l'action suivante et réservent les visites, un conseiller humain prenant le relais quand c'est décisif.",
      proof: [
        "Chaque prospect entrant reçoit une décision structurée de l'agent ; un moteur de règles déterministe prend le relais si le LLM échoue",
        "0 visite réservée en double : contrainte EXCLUDE PostgreSQL (btree_gist) + recherche de créneaux fiable aux changements d'heure",
        "106 cas de test automatisés exécutés sur une vraie base Neon Postgres",
        "3 langues (FR / NL / EN) ; API sur Render, SPA sur Vercel",
      ],
    },
    "04": {
      category: "GenAI · Vidéo",
      description:
        "Spécification, développement et lancement d'un service de clipping IA qui transforme de longs streams et podcasts en clips verticaux sous-titrés, validés par le client.",
      proof: [
        "Première version en production 48 heures après la spécification, paiements actifs (nov. 2026) ; le produit continue d'évoluer",
        "Pipeline en 4 étapes (probe → Whisper → réalisateur Claude → FFmpeg) sur GitHub Actions, sans serveur à maintenir",
        "4 formules vendues via des liens de paiement Stripe actifs sur un domaine personnalisé",
        "0 clip publié sans l'accord du client (validation humaine)",
      ],
    },
    "05": {
      short: "JOHN & moteur de rapports",
      category: "GenAI · Automatisation",
      title: "Moteur de rapports commentés & JOHN, trésorier IA",
      description:
        "Développement d'un moteur « video-as-code » qui transforme les données comptables d'un client en rapport de gestion commenté, avec une voix clonée utilisée avec consentement.",
      stack: ["Python", "Pillow", "FFmpeg", "TTS local (clone vocal)", "Next.js API"],
      proof: [
        "Un rapport de 2 min 29 se génère en 1 min 30 environ, à partir des données en direct du client",
        "0 chiffre inventé : la narration est bloquée si elle cite un nombre absent des données sources",
        "2 langues (FR / EN) ; premier rapport client livré le jour même de la création du moteur",
        "Le modèle vocal tourne en local, sans envoi dans le cloud ; chaque vidéo porte la mention « voix IA »",
      ],
    },
    "06": {
      category: "Fullstack · Mobile",
      description:
        "Conception d'un système d'exécution web et mobile où chaque projet a un seul objectif mesurable, des jalons et un Victory Log des résultats et des enseignements.",
      proof: [
        "329 cas de test automatisés (Vitest + Playwright)",
        "2 applications (web + mobile) issues d'1 monorepo",
        "0 mesure écrasée : historique en ajout seul (append-only)",
      ],
    },
    "07": {
      category: "FinTech · Backend",
      title: "REM — Automatisation des opérations financières",
      description:
        "Automatisation de la chaîne de la facture à la comptabilité pour les PME belges : facture Peppol → validation → rapprochement fournisseur → approbation → écriture comptable → prévision de trésorerie.",
      proof: [
        "Chaîne en 6 étapes automatisée de bout en bout, factures en double détectées avant paiement",
        "Conforme Peppol BIS 3.0 (UBL), multi-tenant, décisions consignées en ADR",
        "110 fichiers de test, 88 commits",
      ],
    },
    "08": {
      category: "Fullstack · Ops commerciales",
      description:
        "Développement et mise en service d'un système commercial du premier appel au contrat signé : réservation → page pré-appel sécurisée → signature électronique des NDA et contrats → paiement Stripe des audits avec expert → tableau de bord commercial.",
      stack: ["TypeScript", "Fastify", "Drizzle ORM", "Vue 3", "Neon", "Stripe", "Vercel"],
      proof: [
        "En ligne depuis nov. 2026, utilisé par un partenaire pour prospecter des écoles",
        "NDA signés électroniquement avec 3 entreprises, en droit belge ou congolais : nom saisi + signature manuscrite + code unique envoyé par e-mail, avec l'empreinte du document, l'heure et l'IP conservées comme preuves",
        "Audits avec expert facturés au temps passé via des liens de paiement Stripe (TVA incluse), confirmés par un webhook à signature vérifiée",
        "486 cas de test automatisés ; n'importe quel outil de réservation se branche via 1 interface de webhook signé ; 3 langues",
      ],
    },
    "09": {
      category: "Fullstack · Mobile",
      description:
        "Développement et lancement d'un réseau d'opportunités d'affaires entre la Belgique, le Maroc et la RD Congo, avec des opportunités vérifiées et un suivi de l'exécution.",
      proof: [
        "En ligne en pré-lancement avec sa première page de campagne",
        "116 cas de test automatisés (Vitest + Playwright)",
        "Rôle de base de données à privilèges minimaux à l'exécution ; web + API livrés en 1 seul projet Vercel",
      ],
    },
    "10": {
      category: "Fullstack · Mobile",
      title: "RDP — Plateforme de livraison",
      description:
        "Audit et unification d'une plateforme de livraison pour restaurants africains en Belgique : applications web admin, restaurant et livreur, plus une application mobile livreur.",
      proof: [
        "2 modèles de commande concurrents fusionnés en 1 flux de bout en bout",
        "16/16 scénarios de bout en bout réussis avec Playwright sur le vrai backend",
        "4 dépôts alignés : backend, web, mobile, documentation de la plateforme",
      ],
    },
    "11": {
      category: "Déploiement client",
      description:
        "Livraison d'un site de salon avec réservation en ligne, boutique, programme ambassadeur et back-office pour un client à Bruxelles.",
      proof: ["Client payant en production", "84 cas de test automatisés", "55 commits"],
    },
    "12": {
      category: "SaaS · Fullstack",
      description:
        "Développement d'un ERP pour grossistes : stocks, facturation et coordination des revendeurs, avec une application mobile offline-first pour le terrain.",
      proof: [
        "Les commerciaux terrain travaillent même sans réseau : l'application mobile offline-first se synchronise ensuite",
        "Tableau de bord web multi-tenant ; 202 commits entre frontend et backend",
      ],
    },
    "13": {
      category: "Frontend",
      description: "Livraison d'un site bilingue pour une agence de stratégie événementielle à Kinshasa.",
      proof: [
        "2 langues ; chaque formulaire validé avec Zod, e-mails via Resend",
        "Tests unitaires + de bout en bout",
      ],
    },
    "14": {
      category: "Frontend",
      description: "Livraison d'un site bilingue FR/EN pour un bureau de génie civil à Kinshasa.",
      proof: ["30 contrôles qualité automatisés : parité i18n, SEO, attributs d'accessibilité, liens"],
    },
    "15": {
      short: "Site Robust Code",
      category: "Frontend",
      title: "Site web de Robust Code",
      description:
        "Création du site de l'entreprise avec offres, articles et formulaire de contact relié à une API.",
      proof: ["142 commits", "Chaque lead est enregistré dans PostgreSQL et notifié par e-mail"],
    },
    "16": {
      category: "Fullstack · GovTech",
      description:
        "Développement d'un portefeuille numérique de documents administratifs pour les citoyens de RD Congo, sur iOS et Android.",
      proof: ["1 application citoyenne + 3 back-offices web (agent, bourgmestre, admin)"],
    },
    "17": {
      category: "Fullstack",
      description: "Développement d'une application de gestion scolaire : tableau de bord web et application mobile.",
      proof: ["2 applications (web + mobile) ; vidéo de démo sur YouTube"],
    },
    "18": {
      short: "Données wallet — Kinshasa",
      category: "Data engineering",
      title: "Adoption du portefeuille numérique — Kinshasa",
      description:
        "Mise en place de pipelines ETL sur des jeux de données réels (ex. GSMA), de modèles prédictifs et de KPI pour prévoir l'adoption du portefeuille numérique.",
      proof: ["1 pipeline de bout en bout : ingestion → modèle → tableau de bord"],
    },
    "19": {
      short: "Données wallet — Europe",
      category: "Data engineering",
      title: "Adoption du portefeuille numérique — Europe",
      description:
        "Développement de pipelines de données et de modèles de scénarios pour évaluer l'adéquation au marché et l'adoption en Belgique.",
      proof: ["Modèles de scénarios alimentant une étude go-to-market"],
    },
  },

  // Archive, par nom anglais (clé = name dans lib/projects.js).
  archive: {
    "Carré — VIP booth marketplace": {
      name: "Carré — marketplace de carrés VIP",
      note: "Moteur de réservation avec verrous de ligne + contrainte EXCLUDE, 113 cas de test",
    },
    "Robust Cleaner (macOS)": { note: "Audit en lecture seule → manifeste signé → nettoyage confirmé, 57 XCTests" },
    "DRC Gold Trading SA": { note: "Vitrine de traçabilité des lots d'or, Jest + Vitest" },
    "Bloomfield Investment platform": {
      name: "Plateforme Bloomfield Investment",
      note: "Plateforme pour une agence de notation panafricaine",
    },
    "Golf Anywhere": { note: "Landing page animée" },
    "VILYA platform": {
      name: "Plateforme VILYA",
      note: "Plateforme d'opérations géospatiales, jalon 0 (architecture cible)",
    },
    "Robust Code investor pitch": { name: "Pitch investisseurs Robust Code", note: "Présentation animée au scroll" },
    "Robust Growth pitch deck": { name: "Pitch deck Robust Growth", note: "Présentation d'entreprise de 16 slides" },
    "Robust Code Automation": { note: "Tunnel d'audit gratuit en automatisation IA" },
    "Robust Customer Management": { note: "CRM interne, fork du CRM open source Comp AI (MIT)" },
    "Momentum OS marketing": { note: "Présentation produit animée au scroll" },
    RSDDF: {
      stack: "Méthodologie",
      note: "Robust Specification Driven Development Framework, appliqué à chaque projet",
    },
    "GTM Engine": { stack: "Python · agents IA", note: "Conception open source d'une automatisation go-to-market B2B" },
    "Leadership Academia voice agent": {
      name: "Agent vocal Leadership Academia",
      note: "Agent téléphonique IA qui répond aux appels entrants",
    },
    "RobustBot backend": { name: "Backend RobustBot", note: "Backend de chatbot" },
    "RahLab dashboard": { name: "Tableau de bord RahLab", note: "Tableau de bord client" },
    "RDC e-Gov / Citizen app": {
      name: "RDC e-Gov / app citoyenne",
      note: "Applications mobiles GovTech (Govtech, citoyen-APP, Kinshasa Administration)",
    },
    "Diaspora e-commerce": { name: "E-commerce diaspora", note: "Marketplace pour la diaspora" },
    "Be.solution": { note: "Plateforme de services communaux (4 dépôts)" },
    "The Way solution": { note: "Application web client" },
    "Institut de l'Encrier": { note: "Site web client, Kinshasa" },
    "Delle Concept": { note: "Site web client" },
    "CFA Corridor du Nord de l'Ontario": { note: "Site web client" },
    "Elegance Nails": { note: "Site de démo pour salon" },
    "Ahhh... La Belle Époque": { note: "Site web de restaurant" },
    "Robust (PHP)": { note: "Première application web de l'entreprise" },
  },
};

export default fr;
