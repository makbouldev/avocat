export const expertises = [
  {
    slug: 'droit-des-affaires',
    title: 'Droit des affaires',
    icon: 'BriefcaseBusiness',
    description: 'Sociétés, contrats et conseil aux entreprises.',
    detail: 'Le cabinet accompagne les dirigeants dans la création et le fonctionnement de leur société, la négociation de leurs contrats et les décisions qui engagent l’entreprise.',
    topics: [
      { title: 'Sociétés et organisation', description: 'Examiner la structure de l’entreprise et préparer les documents liés à sa création ou à son fonctionnement.' },
      { title: 'Contrats commerciaux', description: 'Rédiger, relire ou négocier les clauses qui encadrent vos relations avec vos partenaires.' },
      { title: 'Conseil aux dirigeants', description: 'Identifier les risques juridiques d’une décision et examiner les options à votre disposition.' },
    ],
  },
  {
    slug: 'droit-immobilier',
    title: 'Droit immobilier',
    icon: 'Building2',
    description: 'Achats, ventes, baux et construction.',
    detail: 'Le cabinet intervient à l’occasion d’une acquisition, d’une vente, de la signature d’un bail ou d’un différend lié à un bien immobilier.',
    topics: [
      { title: 'Acquisition et vente', description: 'Examiner les documents d’une transaction et les engagements prévus avant la signature.' },
      { title: 'Baux et relation locative', description: 'Relire ou rédiger les clauses du bail et vous accompagner en cas de désaccord.' },
      { title: 'Construction et propriété', description: 'Analyser les pièces d’un différend relatif à des travaux ou à la propriété d’un bien.' },
    ],
  },
  {
    slug: 'droit-de-la-famille',
    title: 'Droit de la famille',
    icon: 'UsersRound',
    description: 'Divorce, garde des enfants et successions.',
    detail: 'Le cabinet accompagne les familles dans les situations de séparation, les questions relatives aux enfants et le règlement des successions.',
    topics: [
      { title: 'Séparation et divorce', description: 'Faire le point sur votre situation et préparer les démarches liées à une séparation.' },
      { title: 'Organisation de la vie des enfants', description: 'Examiner les questions liées à la résidence des enfants et aux relations avec chacun des parents.' },
      { title: 'Successions', description: 'Identifier les documents utiles et accompagner les démarches au sujet du patrimoine familial.' },
    ],
  },
  {
    slug: 'droit-du-travail',
    title: 'Droit du travail',
    icon: 'UserRoundCheck',
    description: 'Contrats de travail, ruptures et différends.',
    detail: 'Le cabinet conseille les salariés et les employeurs lors de la rédaction d’un contrat, d’une rupture ou d’un différend lié à la relation de travail.',
    topics: [
      { title: 'Contrats de travail', description: 'Examiner les clauses du contrat et les documents qui encadrent les conditions de travail.' },
      { title: 'Rupture de la relation de travail', description: 'Étudier la situation et les documents avant d’engager les démarches envisagées.' },
      { title: 'Différends entre salariés et employeurs', description: 'Analyser les échanges et les pièces pour identifier les possibilités de règlement.' },
    ],
  },
  {
    slug: 'contentieux',
    title: 'Contentieux',
    icon: 'Scale',
    description: 'Litiges, règlement amiable et représentation.',
    detail: 'Le cabinet examine le différend et les possibilités de règlement amiable. Lorsqu’une procédure est envisagée, il accompagne la préparation du dossier et la représentation.',
    topics: [
      { title: 'Analyse du différend', description: 'Reconstituer les faits, examiner les documents et cerner les points de désaccord.' },
      { title: 'Recherche d’un accord', description: 'Évaluer la possibilité d’un règlement amiable et préparer les échanges avec l’autre partie.' },
      { title: 'Préparation et suivi de la procédure', description: 'Rassembler les pièces et vous accompagner dans les étapes de la procédure.' },
    ],
  },
  {
    slug: 'conseil-juridique',
    title: 'Conseil juridique',
    icon: 'Gavel',
    description: 'Avis juridiques et analyse de documents.',
    detail: 'Le cabinet analyse les documents et les questions liés à votre situation pour vous aider à comprendre vos engagements et à décider des suites à donner.',
    topics: [
      { title: 'Examen des documents', description: 'Relire les contrats, courriers et autres pièces qui concernent votre demande.' },
      { title: 'Avis sur votre situation', description: 'Clarifier les points juridiques soulevés par votre projet ou votre décision.' },
      { title: 'Préparation des prochaines démarches', description: 'Déterminer les informations à réunir et les démarches à envisager.' },
    ],
  },
].map((expertise) => ({ ...expertise, href: '/expertises/' + expertise.slug + '/' }))
