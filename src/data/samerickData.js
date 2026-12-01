// Configuração centralizada dos dados reais e verificados da Samérick Alianças
// Nenhuma informação fictícia (e-mails, CNPJ, preços ou horários não informados).

export const BRAND = {
  name: 'Samérick Alianças',
  shortName: 'SAMÉRICK',
  subName: 'ALIANÇAS',
  activity: 'Fabricação de alianças de ouro, prata e moeda antiga',
  logoPath: '/images/logo-samerick.webp',
  whatsappNumber: '5514998051196',
  whatsappDisplay: '(14) 99805-1196',
  whatsappUrl: 'https://wa.me/5514998051196',
  phoneHref: 'tel:+5514998051196',
  instagramHandle: '@samerickaliancas',
  instagramUrl: 'https://www.instagram.com/samerickaliancas/',
  address: {
    street: 'Rua Arthur Augusto de Godoy, 278',
    neighborhood: 'Bela Vista',
    city: 'Piratininga - SP',
    postalCode: '17492-002',
    country: 'Brasil',
    full: 'Rua Arthur Augusto de Godoy, 278 — Bela Vista, Piratininga - SP, CEP 17492-002',
    mapsQuery: 'Samérick+Alianças+Rua+Arthur+Augusto+de+Godoy,+278,+Bela+Vista,+Piratininga+-+SP,+17492-002',
    placeId: 'ChIJUzGXBw9mv5QR13EO1p0KKFg',
    googleProfileUrl:
      'https://www.google.com/maps/search/?api=1&query=Sam%C3%A9rick%20Alian%C3%A7as&query_place_id=ChIJUzGXBw9mv5QR13EO1p0KKFg',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Rua+Arthur+Augusto+de+Godoy,+278+-+Bela+Vista,+Piratininga+-+SP,+17492-002&destination_place_id=ChIJUzGXBw9mv5QR13EO1p0KKFg',
  },
  hours: [
    { days: 'Segunda a sexta', time: '09h às 18h' },
    { days: 'Sábado', time: '09h às 17h' },
  ],
  hoursSummary: 'Segunda a sexta, 09h às 18h • Sábado, 09h às 17h',
  reputation: {
    rating: '5,0',
    ratingScale: '5',
    reviewCount: 23,
    platform: 'Google',
    highlights: [
      'Atendimento atencioso',
      'Agilidade',
      'Capricho no acabamento',
      'Qualidade e durabilidade',
      'Atendimento pelo WhatsApp',
    ],
  },
  footerCredit: 'Desenvolvido por 8bit Lab • Deivison',
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: 'Coleções', href: '#colecoes' },
  { label: 'Ateliê', href: '#atelie' },
  { label: 'Medida', href: '#medida' },
  { label: 'Consulta', href: '#consulta' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
]

export const HERO_DATA = {
  eyebrow: 'ALIANÇAS FEITAS PARA',
  headlineAccent: 'atravessar',
  headlineEnd: 'o tempo.',
  subtitle:
    'Joias autorais, criadas artesanalmente para celebrar hoje e todos os capítulos que ainda virão.',
  primaryCtaLabel: 'Conhecer as coleções',
  primaryCtaHref: '#colecoes',
  scheduleCtaLabel: 'Agendar atendimento',
  scheduleMessage:
    'Olá, Samérick Alianças. Gostaria de agendar um atendimento para conhecer as alianças.',
  image: '/images/hero-alianca-casal.webp',
  imageAlt: 'Noivo colocando aliança dourada e anel solitário na mão da noiva',
}

export const EDITORIAL_ASSETS = {
  silkTransition: '/images/editorial/champagne-silk-transition.webp',
  atelierEngraving: '/images/editorial/atelie-gravacao-artesanal.webp',
  atelierEngravingAlt:
    'Imagem conceitual de gravação artesanal em aliança dourada com buril de precisão',
  logoDebossed: '/images/editorial/samerick-logo-baixo-relevo.webp',
  logoDebossedAlt:
    'Símbolo da Samérick Alianças gravado em baixo relevo sobre superfície escura iluminada',
  serviceSolitaire: '/images/prata-950-solitario-classico.webp',
  serviceSolitaireAlt:
    'Anel solitário clássico em Prata 950 sobre pedra travertino e tecido natural',
}

export const MATERIAL_CATEGORIES = [
  { id: 'todos', label: 'Todas as peças' },
  { id: 'ouro', label: 'Ouro 18k' },
  { id: 'prata', label: 'Prata 950' },
  { id: 'moeda-antiga', label: 'Moeda Antiga' },
]

// Todas as 6 fotografias reais de produtos preservadas do projeto original
export const COLLECTIONS_CATALOG = [
  {
    id: 'ouro-18k-solitario',
    number: '01',
    category: 'ouro',
    categoryLabel: 'Ouro 18k',
    title: 'Ouro 18k & Solitário',
    shortSubtitle: 'Tradição e elegância em ouro maciço 750.',
    material: 'Ouro 18k (750)',
    note: 'Alianças forjadas em ouro maciço acompanhadas de solitário na mesma tonalidade, pensadas para vestir com conforto e presença ao longo dos anos.',
    highlights: ['Ouro 18k maciço', 'Combinação com solitário', 'Acabamento polido artesanal'],
    image: '/images/ouro-18k-solitario-escuro.webp',
    imageAlt: 'Alianças em Ouro 18k com anel solitário sobre fundo escuro',
    whatsappMessage:
      'Olá, Samérick Alianças. Gostaria de conversar sobre o modelo Ouro 18k & Solitário.',
  },
  {
    id: 'moeda-antiga',
    number: '02',
    category: 'moeda-antiga',
    categoryLabel: 'Moeda Antiga',
    title: 'Moeda Antiga',
    shortSubtitle: 'Tonalidade dourada permanente e conforto diário.',
    material: 'Moeda Antiga com forro interno',
    note: 'Tonalidade dourada permanente que não descasca, com opção de cravação delicada e acabamento pensado para o uso cotidiano.',
    highlights: ['Cor dourada permanente', 'Forro interno para conforto', 'Opção com pedras cravejadas'],
    image: '/images/moeda-antiga-par.webp',
    imageAlt: 'Par de alianças em Moeda Antiga com detalhes cravejados sobre travertino',
    whatsappMessage:
      'Olá, Samérick Alianças. Gostaria de conversar sobre as alianças em Moeda Antiga.',
  },
  {
    id: 'ouro-18k-escultural',
    number: '03',
    category: 'ouro',
    categoryLabel: 'Ouro 18k',
    title: 'Perfis Esculturais',
    shortSubtitle: 'Formas geométricas sob encomenda.',
    material: 'Ouro 18k sob encomenda',
    note: 'Desenhos geométricos e cravações delicadas executados sob medida para casais que buscam personalidade e traços marcantes.',
    highlights: ['Desenho geométrico autoral', 'Cravação delicada', 'Produção sob encomenda'],
    image: '/images/ouro-18k-escultural.webp',
    imageAlt: 'Par de alianças escultóricas em Ouro 18k sobre pedra natural',
    whatsappMessage:
      'Olá, Samérick Alianças. Gostaria de conhecer os modelos de Perfis Esculturais em Ouro 18k.',
  },
  {
    id: 'ouro-18k-classicas',
    number: '04',
    category: 'ouro',
    categoryLabel: 'Ouro 18k',
    title: 'Ouro 18k Clássicas',
    shortSubtitle: 'Perfil abaulado polido com gravação interna.',
    material: 'Ouro 18k com gravação interna',
    note: 'Perfil abaulado polido e aro cravejado com gravação personalizada no interior, unindo sobriedade e capricho em cada detalhe.',
    highlights: ['Perfil clássico anatômico', 'Gravação interna personalizada', 'Ouro 18k'],
    image: '/images/ouro-18k-classicas.webp',
    imageAlt: 'Par de alianças clássicas em Ouro 18k com gravação interna sobre travertino',
    whatsappMessage:
      'Olá, Samérick Alianças. Gostaria de solicitar informações sobre as alianças Ouro 18k Clássicas.',
  },
  {
    id: 'prata-950-pave',
    number: '05',
    category: 'prata',
    categoryLabel: 'Prata 950',
    title: 'Prata 950 Cravejada',
    shortSubtitle: 'Brilho luminoso e cravação delicada.',
    material: 'Prata 950 maciça',
    note: 'Brilho luminoso e cravação delicada ao longo do aro para celebrar pedidos, noivados e compromissos marcantes.',
    highlights: ['Prata 950 maciça', 'Aro cravejado', 'Brilho luminoso'],
    image: '/images/prata-950-solitario-pave.webp',
    imageAlt: 'Anel solitário em Prata 950 com aro cravejado sobre travertino',
    whatsappMessage:
      'Olá, Samérick Alianças. Gostaria de conversar sobre o modelo Prata 950 Cravejada.',
  },
  {
    id: 'prata-950-solitario',
    number: '06',
    category: 'prata',
    categoryLabel: 'Prata 950',
    title: 'Solitário Clássico',
    shortSubtitle: 'Cravação desenhada para harmonizar com a aliança.',
    material: 'Prata 950 • Ouro 18k',
    note: 'Cravação artesanal desenhada para harmonizar perfeitamente com o perfil da aliança no uso diário.',
    highlights: ['Harmonia com a aliança', 'Disponível em Prata 950 ou Ouro 18k', 'Acabamento polido'],
    image: '/images/prata-950-solitario-classico.webp',
    imageAlt: 'Anel solitário clássico em Prata 950 sobre pedra travertino',
    whatsappMessage:
      'Olá, Samérick Alianças. Gostaria de conhecer o anel Solitário Clássico.',
  },
]

export const ATELIER_SERVICES = [
  {
    number: '01',
    title: 'Consultoria & Fabricação Própria',
    summary: 'Atendimento direto em Piratininga e para toda a região de Bauru.',
    detail:
      'Orientação próxima na escolha do material (Ouro 18k, Prata 950 ou Moeda Antiga), largura, conforto anatômico e acabamento — sem intermediários.',
  },
  {
    number: '02',
    title: 'Medida Precisa & Sob Encomenda',
    summary: 'Anéis solitários, aparadores e personalização no seu estilo.',
    detail:
      'Conferência cuidadosa do aro e produção a partir da referência do casal, harmonizando solitários, gravações e proporções para o uso cotidiano.',
  },
  {
    number: '03',
    title: 'Consertos, Soldas e Polimento',
    summary: 'Cuidado contínuo e revitalização das suas joias.',
    detail:
      'Ajuste de numeração, soldas de precisão em anéis e correntes, revisão de garras e polimento completo para devolver o brilho original.',
  },
]

// Padrão brasileiro de aros: 10 (14.8 mm) a 35 (22.8 mm) — PRESERVADO INTEGRALMENTE
export const RING_SIZE_TABLE = [
  { aro: 10, mm: 14.8 },
  { aro: 11, mm: 15.2 },
  { aro: 12, mm: 15.5 },
  { aro: 13, mm: 15.8 },
  { aro: 14, mm: 16.2 },
  { aro: 15, mm: 16.5 },
  { aro: 16, mm: 16.8 },
  { aro: 17, mm: 17.2 },
  { aro: 18, mm: 17.5 },
  { aro: 19, mm: 17.8 },
  { aro: 20, mm: 18.2 },
  { aro: 21, mm: 18.5 },
  { aro: 22, mm: 18.8 },
  { aro: 23, mm: 19.2 },
  { aro: 24, mm: 19.5 },
  { aro: 25, mm: 19.8 },
  { aro: 26, mm: 20.1 },
  { aro: 27, mm: 20.4 },
  { aro: 28, mm: 20.7 },
  { aro: 29, mm: 21.0 },
  { aro: 30, mm: 21.3 },
  { aro: 31, mm: 21.6 },
  { aro: 32, mm: 21.9 },
  { aro: 33, mm: 22.2 },
  { aro: 34, mm: 22.5 },
  { aro: 35, mm: 22.8 },
]

export function getAroFromDiameter(mm) {
  let closest = RING_SIZE_TABLE[0]
  let minDiff = Math.abs(mm - closest.mm)
  for (const item of RING_SIZE_TABLE) {
    const diff = Math.abs(mm - item.mm)
    if (diff < minDiff) {
      minDiff = diff
      closest = item
    }
  }
  return closest.aro
}

// Avaliações preservadas do projeto original (referência estática)
export const TESTIMONIALS_DATA = [
  {
    quote:
      'Experimentamos vários perfis com calma até encontrar o nosso. O acabamento das alianças ficou impecável.',
    author: 'Camila & Rafael',
    context: 'Ouro 18k',
  },
  {
    quote:
      'Atendimento próximo e transparente. Entregaram antes do combinado, com a gravação nítida e muito capricho.',
    author: 'Mariana Souza',
    context: 'Alianças e Solitário',
  },
  {
    quote:
      'Levei minhas alianças antigas para ajuste e polimento e voltaram com aparência de novas.',
    author: 'Lucas Henrique',
    context: 'Ateliê e Revitalização',
  },
]
