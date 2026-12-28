// Nederlands (België) — zelfde sleutels als en.js. Aanspreekvorm: "u".
// "Forward Deployed Engineer" blijft in het Engels: het is de functietitel.

const nl = {
  meta: {
    title: "Jean-Luc Luzemba — Forward Deployed Engineer",
    description:
      "Forward Deployed Engineer: LLM-agents, data- en SaaS-systemen, ter plaatse bij de klant opgeleverd, met gemeten resultaten.",
    pages: { services: "Diensten", resume: "CV", work: "Projecten", contact: "Contact" },
  },

  nav: {
    links: { home: "Home", services: "Diensten", resume: "CV", work: "Projecten", contact: "Contact" },
    hire: "Huur me in",
    language: "Taal",
    menu: "Menu",
  },

  home: {
    role: "Forward Deployed Engineer",
    hello: "Hallo, ik ben",
    intro:
      "Ik werk ter plaatse bij de klant, vertaal het probleem naar software en breng die in productie: LLM-agents, data- en SaaS-systemen. Bij Hag & Ink ligt de maandomzet 143% hoger dan bij de livegang.",
    downloadCv: "CV downloaden",
  },

  stats: {
    years: "Jaar ervaring",
    projects: "GitHub-projecten",
    technologies: "Technologieën in productie",
    commits: "Code-commits",
    live: "Live van GitHub (DearJohnLuke + RobustCode-Incorporated)",
  },

  services: [
    {
      title: "AI-agents & GenAI-engineering",
      description:
        "LLM-agents en AI-pipelines (spraak, video, documenten, beslissingen) ingebouwd in uw systemen, RAG op uw eigen data en MCP-connectoren naar uw tools, met guardrails, menselijke goedkeuring en geautomatiseerde tests.",
    },
    {
      title: "IT-projectmanagement (CIT Projects)",
      description:
        "Plannen, coördineren en opleveren van IT-projecten, met focus op efficiëntie, schaalbaarheid en afstemming met alle stakeholders.",
    },
    {
      title: "Data-analyse & Business Intelligence",
      description:
        "Ruwe data omzetten in bruikbare inzichten met SQL, Power BI en datamodellering, ter ondersteuning van de besluitvorming.",
    },
    {
      title: "Cybersecurity & risicoanalyse",
      description:
        "Kwetsbaarheden opsporen, systemen beveiligen en best practices in cybersecurity toepassen om digitale infrastructuur te beschermen.",
    },
    {
      title: "Ontwikkeling van web- & mobiele apps",
      description:
        "Ontwerp en ontwikkeling van schaalbare web- en mobiele applicaties, met focus op performantie, gebruiksgemak en moderne architecturen.",
    },
  ],

  resume: {
    tabs: { experience: "Ervaring", education: "Opleiding", skills: "Vaardigheden", about: "Over mij" },
    about: {
      title: "Over mij",
      description:
        "Forward Deployed Engineer: ik werk ter plaatse bij de klant, breng in kaart hoe het bedrijf echt draait en ontwerp, bouw en lever het systeem vervolgens van begin tot eind — LLM-agents, TypeScript/Python-backends, PostgreSQL, web en mobiel, cloud en CI/CD. Elk project wordt eerst gespecificeerd, bewezen met geautomatiseerde tests en beoordeeld op gemeten resultaten.",
      info: [
        { fieldName: "Naam", fieldValue: "Jean-Luc Luzemba" },
        { fieldName: "Telefoon", fieldValue: "(+32) 467 613 480" },
        { fieldName: "Ervaring", fieldValue: "5+ jaar" },
        { fieldName: "Telegram", fieldValue: "John Luke Luzemba" },
        { fieldName: "Nationaliteit", fieldValue: "Congolees" },
        { fieldName: "E-mail", fieldValue: "jeanlucluzemba@robust-code.com" },
        { fieldName: "Consultancyopdracht", fieldValue: "Beschikbaar" },
        { fieldName: "Talen", fieldValue: "Frans, Engels, Portugees" },
      ],
    },
    experience: {
      title: "Mijn ervaring",
      description:
        "Sinds november 2024 leid ik Robust Code: 11 implementaties bij klanten, +143% maandomzet bij Hag & Ink sinds de livegang, evolutieve producten waarvan de eerste functionaliteit 1 à 2 werkdagen na ondertekening in gebruik gaat. Daarvoor: functies in ICT, cybersecurity en support bij internationale organisaties.",
      items: [
        {
          company: "Robust Code SARL — LLM-agents, GenAI-pipelines, SaaS",
          position: "Oprichter & Forward Deployed Engineer",
          duration: "2024 - heden",
        },
        {
          company: "Amerikaans Agentschap voor Internationale Ontwikkeling (USAID)",
          position: "Cybersecurityconsultant",
          duration: "2023 - 2024",
        },
        {
          company: "Amerikaans Agentschap voor Internationale Ontwikkeling (USAID)",
          position: "Consultant supporttechnicus",
          duration: "November 2022 - 2023",
        },
        { company: "Nationaal Socialezekerheidsfonds", position: "Stagiair", duration: "Juni 2022" },
        { company: "The-Way International", position: "Supporttechnicus", duration: "2021 - 2022" },
        {
          company: "Freelance & vrijwilligerswerk",
          position: "Webontwikkelaar, socialemediamanager",
          duration: "2020 - 2021",
        },
      ],
    },
    education: {
      title: "Mijn opleiding",
      description:
        "Ik heb een multidisciplinaire expertise in management, cybersecurity, programmeren en webontwikkeling.",
      viewCertificate: "Certificaat bekijken",
      items: [
        { institution: "Harvard University", degree: "Certificaat Python-programmeren", duration: "2024", url: "https://certificates.cs50.io/85f34b4c-b0df-4581-85f3-b2e08d3b5dc7.pdf?size=letter" },
        { institution: "Google", degree: "Certificaat cybersecurity", duration: "2023", url: "https://www.coursera.org/account/accomplishments/verify/MW4EBWYRQ2XY" },
        { institution: "Leadership Academia University", degree: "Bachelor in strategisch management" },
        { institution: "Federale Universiteit van Paraná", degree: "Certificaat Portugese taal" },
        { institution: "Federale Universiteit van Paraná", degree: "Informatica (niet afgerond)" },
        { institution: "Salesian Catholic Contracted", degree: "CESS", duration: "2016" },
      ],
    },
    skills: {
      title: "Mijn vaardigheden",
      description:
        "LLM-agents en GenAI-pipelines (Claude API, Whisper, FFmpeg), RAG op PostgreSQL (pgvector), MCP (Claude Code dagelijks gekoppeld aan Neon, Vercel en GitHub), TypeScript- en Python-backends, web en mobiel, Docker, CI/CD en clouddeployment.",
      names: {
        llm: "LLM-agents (Claude API)",
        rag: "RAG (pgvector + PostgreSQL)",
        mcp: "MCP (Model Context Protocol)",
        ffmpeg: "FFmpeg (videopipelines)",
      },
    },
  },

  contact: {
    labels: { phone: "Telefoon", email: "E-mail", address: "Adres" },
    address: "1000 Brussel, België",
    title: "Laten we samenwerken",
    intro: "Ik hoor graag meer over uw volgende grote idee.",
    firstname: "Voornaam",
    lastname: "Achternaam",
    email: "E-mailadres",
    phone: "Telefoonnummer",
    selectService: "Kies een dienst",
    options: { ai: "AI-agents & GenAI", web: "Web- & mobiele apps", data: "Data-analyse", it: "IT-project", security: "Cybersecurity" },
    sending: "Bezig met versturen…",
    sent: "Bedankt, uw bericht is verstuurd. Ik antwoord u per e-mail.",
    sendAnother: "Nog een bericht versturen",
    errors: {
      name: "Vul uw naam in.",
      email: "Vul een geldig e-mailadres in.",
      phone: "Dit telefoonnummer lijkt niet te kloppen.",
      message: "Uw bericht moet minstens 10 tekens bevatten.",
    },
    unavailable: "Het bericht kon niet via de site worden verstuurd.",
    rateLimited: "Te veel berichten in korte tijd. Probeer het over enkele minuten opnieuw.",
    fallback: "Verstuur het met uw e-mailprogramma",
    fallbackHint: "Uw bericht staat er al in.",
    mailSubject: "Contact via jeanlucluzemba.tech",
    message: "Typ hier uw bericht.",
    send: "Bericht versturen",
  },

  work: {
    projectSuffix: "",
    capitalizeCategory: false,
    measured: "Gemeten resultaten",
    live: "Live project",
    play: "Demovideo afspelen",
    github: "GitHub-repository",
    privateRepo: "Private repository — code-walkthrough op aanvraag",
    privateBadge: "Private repo",
    demoBadge: "Demovideo",
    screenshot: "screenshot",
    allProjects: "Alle projecten",
    moreProjects: "Meer projecten",
    moreIntro:
      "Andere klant- en interne projecten uit de GitHub-organisatie van Robust Code. Private repository's zijn gemarkeerd met een slotje; code-walkthrough op aanvraag.",
  },

  // Vertalingen van de projecten in lib/projects.js, per nummer. Ontbrekende velden behouden de Engelse waarde.
  projects: {
    "01": {
      category: "Klantimplementatie · Impact",
      title: "Hag & Ink — barbier- & tattooshop, Kinshasa",
      description:
        "Uitrol ter plaatse van een systeem voor reservaties, kassa, lonen en rapportering voor een barbier- en tattooshop, gevolgd door een migratie naar ons salonproduct zonder één enkele verkoop te verliezen.",
      proof: [
        "+143% maandomzet: eerste 3 volledige maanden na de livegang (dec 2024 – feb 2025) vs aug – okt 2026",
        "+73% omzet op jaarbasis (jan – okt 2026 vs jan – okt 2025); transacties per maand +74%, team gegroeid van 3 naar 5 medewerkers",
        "2.402 verkopen gemigreerd en maand per maand tot op de cent afgestemd; migratie + ambassadeursprogramma in 7 fasen opgeleverd in 1 dag",
        "Maandelijks beheerrapport als ingesproken video, gegenereerd door onze AI-penningmeester (JOHN), FR / EN",
      ],
    },
    "02": {
      category: "SaaS · Uitrol op locatie",
      description:
        "Twee klantprojecten omgevormd tot één product in de huisstijl van elke klant (reservatiesite + agenda, kassa, lonen, uitgaven, voorraad), dat met elk salon verder evolueert; de eerste functionaliteit gaat 1 à 2 werkdagen na ondertekening in gebruik.",
      proof: [
        "11 salonimplementaties in België, Zwitserland, Frankrijk en DR Congo; 2 betalende klanten",
        "Eerste functionaliteit in gebruik 1 à 2 werkdagen na ondertekening, daarna oplevering in iteraties",
        "0 dubbele boekingen mogelijk: afgedwongen door een exclusion constraint in PostgreSQL",
        "4 talen, 3 valuta (EUR, USD, CHF), tijdzonebewust",
      ],
    },
    "03": {
      category: "AI-agents",
      description:
        "Bouw van een sales-CRM voor vastgoedkantoren waarin LLM-agents elke lead kwalificeren, de volgende actie plannen en bezoeken inplannen, met een menselijke adviseur die overneemt wanneer het ertoe doet.",
      proof: [
        "Elke binnenkomende lead krijgt een gestructureerde beslissing van de agent; een deterministische rules engine neemt over als het LLM faalt",
        "0 dubbel geboekte bezoeken: PostgreSQL btree_gist EXCLUDE-constraint + slotzoeker die de overgang naar zomer- en wintertijd correct afhandelt",
        "106 geautomatiseerde testcases die tegen een echte Neon Postgres-database draaien",
        "3 talen (FR / NL / EN); API op Render, SPA op Vercel",
      ],
    },
    "04": {
      category: "GenAI · Video",
      description:
        "Specificatie, bouw en lancering van een AI-clippingdienst die lange streams en podcasts omzet in verticale clips met ondertitels, goedgekeurd door de klant.",
      proof: [
        "Eerste versie in productie 48 uur na de specificatie, met live betalingen (nov 2026); het product blijft evolueren",
        "Pipeline in 4 stappen (probe → Whisper → Claude als regisseur → FFmpeg) op GitHub Actions, zonder servers om te onderhouden",
        "4 abonnementen verkocht via live Stripe-betaallinks op een eigen domein",
        "0 clips gepubliceerd zonder goedkeuring van de klant (menselijke controle)",
      ],
    },
    "05": {
      short: "JOHN & rapportengine",
      category: "GenAI · Automatisering",
      title: "Engine voor ingesproken rapporten & JOHN, AI-penningmeester",
      description:
        "Bouw van een video-as-code-engine die de boekhoudgegevens van een klant omzet in een ingesproken beheerrapport, met een gekloonde stem waarvoor toestemming werd gegeven.",
      stack: ["Python", "Pillow", "FFmpeg", "Lokale TTS (stemkloon)", "Next.js API"],
      proof: [
        "Een rapport van 2:29 wordt in ongeveer 1,5 minuut gerenderd, op basis van de live data van de klant",
        "0 verzonnen cijfers: de voice-over wordt geblokkeerd zodra die een getal noemt dat niet in de brongegevens staat",
        "2 talen (FR / EN); eerste klantrapport opgeleverd op de dag dat de engine werd gebouwd",
        "Het stemmodel draait lokaal, zonder upload naar de cloud; elke video draagt het label 'AI-stem'",
      ],
    },
    "06": {
      category: "Fullstack · Mobiel",
      description:
        "Bouw van een uitvoeringssysteem voor web en mobiel waarin elk project één meetbaar doel heeft, mijlpalen en een Victory Log met resultaten en lessen.",
      proof: [
        "329 geautomatiseerde testcases (Vitest + Playwright)",
        "2 apps (web + mobiel) uit 1 monorepo",
        "0 overschreven metingen: append-only geschiedenis",
      ],
    },
    "07": {
      category: "FinTech · Backend",
      title: "REM — Automatisering van financiële processen",
      description:
        "Automatisering van de keten van factuur tot boekhouding voor Belgische kmo's: Peppol-factuur → validatie → leveranciersmatch → goedkeuring → boeking → cashflowprognose.",
      proof: [
        "Keten van 6 stappen volledig geautomatiseerd, dubbele facturen onderschept vóór betaling",
        "Conform Peppol BIS 3.0 (UBL), multi-tenant, beslissingen vastgelegd als ADR's",
        "110 testbestanden, 88 commits",
      ],
    },
    "08": {
      category: "Fullstack · Sales ops",
      description:
        "Bouw en ingebruikname van een salessysteem van eerste gesprek tot getekende deal: boeking → beveiligde pre-call-pagina → elektronische ondertekening van NDA's en contracten → Stripe-betaling voor audits met een expert → salesdashboard.",
      stack: ["TypeScript", "Fastify", "Drizzle ORM", "Vue 3", "Neon", "Stripe", "Vercel"],
      proof: [
        "Live sinds nov 2026 en gebruikt door een partner om scholen te prospecteren",
        "NDA's elektronisch ondertekend met 3 bedrijven, naar Belgisch of Congolees recht: getypte naam + getekende handtekening + eenmalige code per e-mail, met de hash van het document, het tijdstip en het IP-adres bewaard als bewijs",
        "Audits met een expert gefactureerd op bestede tijd via Stripe-betaallinks (btw inbegrepen), bevestigd door een webhook met gecontroleerde handtekening",
        "486 geautomatiseerde testcases; elke boekingstool koppelt aan via 1 interface met ondertekende webhooks; 3 talen",
      ],
    },
    "09": {
      category: "Fullstack · Mobiel",
      description:
        "Bouw en lancering van een netwerk voor zakelijke opportuniteiten tussen België, Marokko en DR Congo, met geverifieerde opportuniteiten en opgevolgde uitvoering.",
      proof: [
        "Live in pre-launch met de eerste campagnepagina",
        "116 geautomatiseerde testcases (Vitest + Playwright)",
        "Databaserol met minimale rechten tijdens runtime; web + API opgeleverd als 1 Vercel-project",
      ],
    },
    "10": {
      category: "Fullstack · Mobiel",
      title: "RDP — Leveringsplatform",
      description:
        "Audit en eenmaking van een leveringsplatform voor Afrikaanse restaurants in België: webapps voor admin, restaurant en koerier, plus een mobiele app voor koeriers.",
      proof: [
        "2 concurrerende bestelmodellen samengevoegd tot 1 end-to-endflow",
        "16/16 end-to-endscenario's slagen met Playwright tegen de echte backend",
        "4 repository's op elkaar afgestemd: backend, web, mobiel, platformdocumentatie",
      ],
    },
    "11": {
      category: "Klantimplementatie",
      description:
        "Oplevering van een salonwebsite met online reservaties, webshop, ambassadeursprogramma en back-office voor een klant in Brussel.",
      proof: ["Betalende klant in productie", "84 geautomatiseerde testcases", "55 commits"],
    },
    "12": {
      category: "SaaS · Fullstack",
      description:
        "Bouw van een ERP voor groothandelaars: voorraad, facturatie en coördinatie van wederverkopers, met een offline-first mobiele app voor op het terrein.",
      proof: [
        "Buitendienstmedewerkers werken door zonder netwerk: de offline-first mobiele app synchroniseert achteraf",
        "Multi-tenant webdashboard; 202 commits over frontend en backend",
      ],
    },
    "13": {
      category: "Frontend",
      description: "Oplevering van een tweetalige site voor een bureau voor evenementenstrategie in Kinshasa.",
      proof: ["2 talen; elk formulier gevalideerd met Zod, e-mails via Resend", "Unit- en end-to-endtests"],
    },
    "14": {
      category: "Frontend",
      description: "Oplevering van een tweetalige FR/EN-site voor een ingenieursbureau in burgerlijke bouwkunde in Kinshasa.",
      proof: ["30 geautomatiseerde kwaliteitscontroles: i18n-pariteit, SEO, toegankelijkheidsattributen, links"],
    },
    "15": {
      short: "Robust Code-site",
      category: "Frontend",
      title: "Website van Robust Code",
      description: "Bouw van de bedrijfswebsite met aanbod, inzichten en een leadformulier gekoppeld aan een API.",
      proof: ["142 commits", "Elke lead wordt opgeslagen in PostgreSQL en per e-mail gemeld"],
    },
    "16": {
      category: "Fullstack · GovTech",
      description:
        "Bouw van een digitale wallet voor administratieve documenten voor burgers van DR Congo, op iOS en Android.",
      proof: ["1 burgerapp + 3 web-back-offices (ambtenaar, burgemeester, admin)"],
    },
    "17": {
      category: "Fullstack",
      description: "Bouw van een app voor schoolbeheer: webdashboard en mobiele app.",
      proof: ["2 apps (web + mobiel); demovideo op YouTube"],
    },
    "18": {
      short: "Walletdata — Kinshasa",
      category: "Data engineering",
      title: "Adoptie van digitale wallets — Kinshasa",
      description:
        "Bouw van ETL-pipelines op echte datasets (bv. GSMA), voorspellende modellen en KPI's om de adoptie van digitale wallets te voorspellen.",
      proof: ["1 end-to-endpipeline: ingestie → model → dashboard"],
    },
    "19": {
      short: "Walletdata — Europa",
      category: "Data engineering",
      title: "Adoptie van digitale wallets — Europa",
      description:
        "Bouw van datapipelines en scenariomodellen om de marktfit en de adoptie in België te evalueren.",
      proof: ["Scenariomodellen als input voor een go-to-marketstudie"],
    },
  },

  // Archief, per Engelse naam (sleutel = name in lib/projects.js).
  archive: {
    "Carré — VIP booth marketplace": {
      name: "Carré — marktplaats voor VIP-tafels",
      note: "Boekingsengine met row locks + EXCLUDE-constraint, 113 testcases",
    },
    "Robust Cleaner (macOS)": { note: "Read-only audit → ondertekend manifest → bevestigde opschoning, 57 XCTests" },
    "DRC Gold Trading SA": { note: "Showcase voor de traceerbaarheid van goudloten, Jest + Vitest" },
    "Bloomfield Investment platform": {
      name: "Bloomfield Investment-platform",
      note: "Platform voor een pan-Afrikaans ratingbureau",
    },
    "Golf Anywhere": { note: "Geanimeerde landingspagina" },
    "VILYA platform": {
      name: "VILYA-platform",
      note: "Platform voor geospatiale operaties, mijlpaal 0 (doelarchitectuur)",
    },
    "Robust Code investor pitch": { name: "Robust Code-investeerderspitch", note: "Scroll-gestuurde presentatie" },
    "Robust Growth pitch deck": { name: "Robust Growth-pitchdeck", note: "Bedrijfspresentatie van 16 slides" },
    "Robust Code Automation": { note: "Funnel voor een gratis audit van AI-automatisering" },
    "Robust Customer Management": { note: "Intern CRM, fork van het open-source Comp AI CRM (MIT)" },
    "Momentum OS marketing": { note: "Scroll-gestuurde productpresentatie" },
    RSDDF: {
      stack: "Methodologie",
      note: "Robust Specification Driven Development Framework, toegepast op elk project",
    },
    "GTM Engine": { stack: "Python · AI-agents", note: "Open-source ontwerp voor B2B-go-to-market-automatisering" },
    "Leadership Academia voice agent": {
      name: "Spraakagent Leadership Academia",
      note: "AI-telefoonagent die inkomende oproepen beantwoordt",
    },
    "RobustBot backend": { name: "RobustBot-backend", note: "Chatbot-backend" },
    "RahLab dashboard": { name: "RahLab-dashboard", note: "Klantendashboard" },
    "RDC e-Gov / Citizen app": {
      name: "RDC e-Gov / burgerapp",
      note: "Mobiele GovTech-apps (Govtech, citoyen-APP, Kinshasa Administration)",
    },
    "Diaspora e-commerce": { note: "Marktplaats voor de diaspora" },
    "Be.solution": { note: "Platform voor gemeentelijke diensten (4 repo's)" },
    "The Way solution": { note: "Webapp voor een klant" },
    "Institut de l'Encrier": { note: "Klantwebsite, Kinshasa" },
    "Delle Concept": { note: "Klantwebsite" },
    "CFA Corridor du Nord de l'Ontario": { note: "Klantwebsite" },
    "Elegance Nails": { note: "Demosite voor een salon" },
    "Ahhh... La Belle Époque": { note: "Restaurantwebsite" },
    "Robust (PHP)": { note: "Eerste webapp van het bedrijf" },
  },
};

export default nl;
