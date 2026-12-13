export const WHATSAPP_NUMBER = '5551995297018';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type FrameFinish = 'Preta Fosca' | 'Madeira Natural' | 'Branca Laqueada' | 'Dourada';

export const FRAME_FINISHES: { name: FrameFinish; frameHex: string; innerBevelHex: string }[] = [
  { name: 'Preta Fosca', frameHex: '#18181B', innerBevelHex: '#2E2E33' },
  { name: 'Madeira Natural', frameHex: '#A67C52', innerBevelHex: '#C29B70' },
  { name: 'Branca Laqueada', frameHex: '#F3F2EE', innerBevelHex: '#DDDAD2' },
  { name: 'Dourada', frameHex: '#B89242', innerBevelHex: '#D4B46A' },
];

export interface ProductLineSize {
  id: string;
  line: 'grande-formato' | 'classica';
  lineLabel: string;
  dimensions: string;
  priceFormatted: string;
  badge?: string;
  kitNote?: string;
  kitPriceFormatted?: string;
  deliveryEligible: boolean;
  kitDeliveryEligible?: boolean;
  whatsappLabel: string;
}

export const LARGE_FORMAT_OPTIONS: ProductLineSize[] = [
  {
    id: 'gf-80x60',
    line: 'grande-formato',
    lineLabel: 'Borda Infinita (Sem Moldura)',
    dimensions: '80×60 cm',
    priceFormatted: 'R$ 229,90',
    deliveryEligible: true,
    whatsappLabel: '80x60 cm (Borda Infinita - R$ 229,90)',
  },
  {
    id: 'gf-100x50',
    line: 'grande-formato',
    lineLabel: 'Borda Infinita (Sem Moldura)',
    dimensions: '100×50 cm',
    priceFormatted: 'R$ 299,90',
    deliveryEligible: true,
    whatsappLabel: '100x50 cm (Borda Infinita - R$ 299,90)',
  },
  {
    id: 'gf-120x60',
    line: 'grande-formato',
    lineLabel: 'Borda Infinita (Sem Moldura)',
    dimensions: '120×60 cm',
    priceFormatted: 'R$ 349,90',
    deliveryEligible: true,
    whatsappLabel: '120x60 cm (Borda Infinita - R$ 349,90)',
  },
  {
    id: 'gf-150x100',
    line: 'grande-formato',
    lineLabel: 'Borda Infinita (Sem Moldura)',
    dimensions: '150×100 cm',
    priceFormatted: 'R$ 399,90',
    badge: 'Mais Vendido',
    deliveryEligible: true,
    whatsappLabel: '150x100 cm (Borda Infinita - R$ 399,90)',
  },
];

export const CLASSIC_FRAME_OPTIONS: ProductLineSize[] = [
  {
    id: 'cl-30x20',
    line: 'classica',
    lineLabel: 'Com Moldura + Acetato',
    dimensions: '30×20 cm',
    priceFormatted: 'R$ 49,90',
    kitNote: 'ou Kit com 3 peças por R$ 119,90',
    kitPriceFormatted: 'R$ 119,90',
    deliveryEligible: true,
    kitDeliveryEligible: true,
    whatsappLabel: '30x20 cm (Com Moldura + Acetato - R$ 49,90)',
  },
  {
    id: 'cl-40x30',
    line: 'classica',
    lineLabel: 'Com Moldura + Acetato',
    dimensions: '40×30 cm',
    priceFormatted: 'R$ 69,90',
    kitNote: 'ou Kit com 3 peças por R$ 169,90',
    kitPriceFormatted: 'R$ 169,90',
    deliveryEligible: true,
    kitDeliveryEligible: true,
    whatsappLabel: '40x30 cm (Com Moldura + Acetato - R$ 69,90)',
  },
  {
    id: 'cl-60x40',
    line: 'classica',
    lineLabel: 'Com Moldura + Acetato',
    dimensions: '60×40 cm',
    priceFormatted: 'R$ 109,90',
    deliveryEligible: true,
    whatsappLabel: '60x40 cm (Com Moldura + Acetato - R$ 109,90)',
  },
];

export const ORDER_CHECKOUT_NOTICE =
  'Como funciona: Escolha seus quadros e finalize o pedido. Nossa equipe entra em contato para combinar a melhor forma de envio e pagamento (Pix ou cartão em até 12x com acréscimo da operadora). Para quadros personalizados com foto, solicitamos um sinal de 30% via Pix. Prazo médio de produção e entrega: 5 a 8 dias úteis.';

export interface ArtworkItem {
  id: string;
  slotCode: string;
  title: string;
  subtheme: string;
  orientation: 'vertical' | 'horizontal';
  defaultFrame: FrameFinish;
  /**
   * Para inserir a foto real deste quadro no futuro, basta preencher imageUrl
   * com o caminho da imagem (ex: "/fotos/casa-01.jpg").
   */
  imageUrl?: string;
}

export interface CollectionTheme {
  isDark: boolean;
  pageBg: string;
  surfaceBg: string;
  cardBg: string;
  headerBg: string;
  textPrimary: string;
  textMuted: string;
  borderSubtle: string;
  accentHex: string;
  accentSecondaryHex: string;
  buttonBg: string;
  buttonText: string;
  buttonHoverBg: string;
  pillActiveBg: string;
  pillActiveText: string;
  frameBackdrop: string;
}

export interface CollectionConfig {
  slug: string;
  path: string;
  shortName: string;
  title: string;
  tagline: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  subthemes: string[];
  theme: CollectionTheme;
  swatchColors: [string, string, string];
  artworks: ArtworkItem[];
}

export const HOME_THEME: CollectionTheme = {
  isDark: false,
  pageBg: '#FFFFFF',
  surfaceBg: '#F7F5F0',
  cardBg: '#FFFFFF',
  headerBg: 'rgba(255, 255, 255, 0.94)',
  textPrimary: '#141414',
  textMuted: '#57534E',
  borderSubtle: '#E6E2D8',
  accentHex: '#9E782B',
  accentSecondaryHex: '#C5A059',
  buttonBg: '#141414',
  buttonText: '#FFFFFF',
  buttonHoverBg: '#2A2A2A',
  pillActiveBg: '#141414',
  pillActiveText: '#FFFFFF',
  frameBackdrop: '#F3F0E8',
};

export const HOME_HERO_IMAGE = '/src/assets/images/hero_casa_dos_quadros_1796752246913.jpg';

export const COLLECTIONS: CollectionConfig[] = [
  {
    slug: 'casa',
    path: '/casa',
    shortName: 'Casa & Lar',
    title: 'Coleção Casa & Lar',
    tagline: 'Aconchego e equilíbrio para transformar cada ambiente da sua casa.',
    description:
      'Impressão em alta definição sobre papel fotográfico e canvas fosco premium, com molduras em madeira de reflorestamento e acabamento artesanal.',
    heroImage: '/src/assets/images/showcase_casa_lar_1796752249225.jpg',
    heroImageAlt: 'Sala de jantar aconchegante com quadros botânicos e abstratos em moldura de madeira natural',
    subthemes: ['Abstratos', 'Natureza', 'Paisagens', 'Cozinha', 'Infantil'],
    swatchColors: ['#F8F6F1', '#4A5D4E', '#B85D43'],
    theme: {
      isDark: false,
      pageBg: '#F8F6F1',
      surfaceBg: '#EFECE3',
      cardBg: '#FFFFFF',
      headerBg: 'rgba(248, 246, 241, 0.95)',
      textPrimary: '#242D26',
      textMuted: '#556158',
      borderSubtle: '#E0DBD0',
      accentHex: '#4A5D4E',
      accentSecondaryHex: '#B85D43',
      buttonBg: '#4A5D4E',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#3B4B3E',
      pillActiveBg: '#4A5D4E',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#EFECE4',
    },
    artworks: [
      { id: 'casa-1', slotCode: 'CL-01', title: 'Formas Orgânicas Terracota', subtheme: 'Abstratos', orientation: 'vertical', defaultFrame: 'Madeira Natural' },
      { id: 'casa-2', slotCode: 'CL-02', title: 'Folhagem Botânica Oliva', subtheme: 'Natureza', orientation: 'vertical', defaultFrame: 'Madeira Natural' },
      { id: 'casa-3', slotCode: 'CL-03', title: 'Horizonte da Serra ao Amanhecer', subtheme: 'Paisagens', orientation: 'horizontal', defaultFrame: 'Preta Fosca' },
      { id: 'casa-4', slotCode: 'CL-04', title: 'Café & Especiarias Artesanais', subtheme: 'Cozinha', orientation: 'vertical', defaultFrame: 'Branca Laqueada' },
      { id: 'casa-5', slotCode: 'CL-05', title: 'Bosque Encantado Aquarela', subtheme: 'Infantil', orientation: 'vertical', defaultFrame: 'Madeira Natural' },
      { id: 'casa-6', slotCode: 'CL-06', title: 'Geometria Suave em Areia', subtheme: 'Abstratos', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
    ],
  },
  {
    slug: 'motores',
    path: '/motores',
    shortName: 'Garagem & Motores',
    title: 'Coleção Garagem & Motores',
    tagline: 'Design automotivo com contraste profundo para garagens, salas e escritórios.',
    description:
      'Impressão em alta definição com pretos profundos e cores vibrantes, moldura em madeira de reflorestamento e vidro opcional de proteção.',
    heroImage: '/src/assets/images/showcase_garagem_motores_1796752249066.jpg',
    heroImageAlt: 'Garagem sofisticada com iluminação cênica e quadros de carros esportivos clássicos em moldura preta',
    subthemes: ['Carros Esportivos', 'Clássicos', 'Motos'],
    swatchColors: ['#0F1012', '#1E2024', '#D9431C'],
    theme: {
      isDark: true,
      pageBg: '#0F1012',
      surfaceBg: '#191B1F',
      cardBg: '#1E2024',
      headerBg: 'rgba(15, 16, 18, 0.94)',
      textPrimary: '#F4F4F5',
      textMuted: '#A8ADB8',
      borderSubtle: '#2D3038',
      accentHex: '#E04F26',
      accentSecondaryHex: '#F97316',
      buttonBg: '#D63F18',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#BD3410',
      pillActiveBg: '#D63F18',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#141518',
    },
    artworks: [
      { id: 'mot-1', slotCode: 'GM-01', title: 'Silhueta GT3 em Pista Noturna', subtheme: 'Carros Esportivos', orientation: 'horizontal', defaultFrame: 'Preta Fosca' },
      { id: 'mot-2', slotCode: 'GM-02', title: 'Cupê Clássico Anos 60', subtheme: 'Clássicos', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'mot-3', slotCode: 'GM-03', title: 'Café Racer Vintage Studio', subtheme: 'Motos', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'mot-4', slotCode: 'GM-04', title: 'Supercarro Vermelho Carmesim', subtheme: 'Carros Esportivos', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'mot-5', slotCode: 'GM-05', title: 'Muscle Car V8 Cromado', subtheme: 'Clássicos', orientation: 'horizontal', defaultFrame: 'Madeira Natural' },
      { id: 'mot-6', slotCode: 'GM-06', title: 'Superbike Curva de Asfalto', subtheme: 'Motos', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
    ],
  },
  {
    slug: 'personalizados',
    path: '/personalizados',
    shortName: 'Memórias & Personalizados',
    title: 'Coleção Memórias & Personalizados',
    tagline: 'Suas fotografias mais especiais eternizadas com acabamento de galeria.',
    description:
      'Tratamento de imagem profissional incluso, impressão em alta definição e molduras nobres em madeira de reflorestamento para preservar cada lembrança.',
    heroImage: '/src/assets/images/showcase_personalizados_fe_1796752250059.jpg',
    heroImageAlt: 'Quarto elegante com composições de quadros de casamento e família em molduras douradas suaves',
    subthemes: ['Família', 'Casamento', 'Debutantes', 'Formaturas'],
    swatchColors: ['#FFFFFF', '#F5EFEA', '#B78475'],
    theme: {
      isDark: false,
      pageBg: '#FFFFFF',
      surfaceBg: '#F5EFEA',
      cardBg: '#FFFFFF',
      headerBg: 'rgba(255, 255, 255, 0.95)',
      textPrimary: '#2C2220',
      textMuted: '#6A5B56',
      borderSubtle: '#EAE0D8',
      accentHex: '#9C6354',
      accentSecondaryHex: '#C48F80',
      buttonBg: '#9C6354',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#855143',
      pillActiveBg: '#9C6354',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#F6F1EC',
    },
    artworks: [
      { id: 'per-1', slotCode: 'MP-01', title: 'Retrato de Família em Preto & Branco', subtheme: 'Família', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'per-2', slotCode: 'MP-02', title: 'Votos & Ensaio de Casamento', subtheme: 'Casamento', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'per-3', slotCode: 'MP-03', title: 'Ensaio Editorial 15 Anos', subtheme: 'Debutantes', orientation: 'vertical', defaultFrame: 'Branca Laqueada' },
      { id: 'per-4', slotCode: 'MP-04', title: 'Conquista & Colação de Grau', subtheme: 'Formaturas', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'per-5', slotCode: 'MP-05', title: 'Composição Mosaico Familiar', subtheme: 'Família', orientation: 'horizontal', defaultFrame: 'Madeira Natural' },
      { id: 'per-6', slotCode: 'MP-06', title: 'Altar ao Pôr do Sol', subtheme: 'Casamento', orientation: 'horizontal', defaultFrame: 'Dourada' },
    ],
  },
  {
    slug: 'zen',
    path: '/zen',
    shortName: 'Zen & Espiritualidade',
    title: 'Coleção Zen & Espiritualidade',
    tagline: 'Serenidade visual para espaços de meditação, clínicas, yoga e descanso.',
    description:
      'Impressão em alta definição com textura suave e fosca antirreflexo opcional, moldura em madeira de reflorestamento e envio protegido.',
    heroImage: '/src/assets/images/showcase_casa_lar_1796752249225.jpg',
    heroImageAlt: 'Ambiente calmo e luminoso com quadros decorativos em tons naturais de areia e verde musgo',
    subthemes: ['Indianos', 'Reiki', 'Yoga', 'Budas'],
    swatchColors: ['#F4EFE6', '#4E5E4F', '#7B6991'],
    theme: {
      isDark: false,
      pageBg: '#F4EFE6',
      surfaceBg: '#EAE3D5',
      cardBg: '#FAF8F3',
      headerBg: 'rgba(244, 239, 230, 0.95)',
      textPrimary: '#242E25',
      textMuted: '#566157',
      borderSubtle: '#DDD5C5',
      accentHex: '#4E5E4F',
      accentSecondaryHex: '#7B6991',
      buttonBg: '#4E5E4F',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#3D4B3E',
      pillActiveBg: '#715F87',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#EAE4D8',
    },
    artworks: [
      { id: 'zen-1', slotCode: 'ZE-01', title: 'Mandala Dourada de Lótus', subtheme: 'Indianos', orientation: 'vertical', defaultFrame: 'Madeira Natural' },
      { id: 'zen-2', slotCode: 'ZE-02', title: 'Alinhamento dos Sete Chakras', subtheme: 'Reiki', orientation: 'vertical', defaultFrame: 'Madeira Natural' },
      { id: 'zen-3', slotCode: 'ZE-03', title: 'Respiração & Postura Minimalista', subtheme: 'Yoga', orientation: 'vertical', defaultFrame: 'Branca Laqueada' },
      { id: 'zen-4', slotCode: 'ZE-04', title: 'Buda em Meditação Serena', subtheme: 'Budas', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'zen-5', slotCode: 'ZE-05', title: 'Ganesha Traço Contínuo', subtheme: 'Indianos', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'zen-6', slotCode: 'ZE-06', title: 'Jardim Zen & Pedras em Equilíbrio', subtheme: 'Reiki', orientation: 'horizontal', defaultFrame: 'Madeira Natural' },
    ],
  },
  {
    slug: 'poprock',
    path: '/poprock',
    shortName: 'Cultura Pop, Rock & Geek',
    title: 'Coleção Cultura Pop, Rock & Geek',
    tagline: 'Personalidade forte e estética de palco para setups gamers, estúdios e salas.',
    description:
      'Cores saturadas com nitidez extrema em impressão HD, moldura preta fosca em madeira de reflorestamento e envio seguro para todo o Brasil.',
    heroImage: '/src/assets/images/showcase_pop_corporativo_1796752250181.jpg',
    heroImageAlt: 'Parede de estúdio criativo com quadros modernos de design gráfico e cultura pop em moldura preta',
    subthemes: ['Pop', 'Rock', 'Games', 'Animes', 'Filmes', 'Desenhos'],
    swatchColors: ['#121215', '#9333EA', '#E11D48'],
    theme: {
      isDark: true,
      pageBg: '#121215',
      surfaceBg: '#1A1A20',
      cardBg: '#1E1E26',
      headerBg: 'rgba(18, 18, 21, 0.94)',
      textPrimary: '#F9FAFB',
      textMuted: '#B2B4C2',
      borderSubtle: '#2E2E3B',
      accentHex: '#E11D48',
      accentSecondaryHex: '#9333EA',
      buttonBg: '#E11D48',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#BE123C',
      pillActiveBg: '#9333EA',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#14141A',
    },
    artworks: [
      { id: 'pop-1', slotCode: 'PR-01', title: 'Ícone Pop Art Contraste Neon', subtheme: 'Pop', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'pop-2', slotCode: 'PR-02', title: 'Guitarra Elétrica & Palco Vintage', subtheme: 'Rock', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'pop-3', slotCode: 'PR-03', title: 'Controle Retrô 16-Bit Blueprint', subtheme: 'Games', orientation: 'horizontal', defaultFrame: 'Preta Fosca' },
      { id: 'pop-4', slotCode: 'PR-04', title: 'Samurai Cyberpunk Tokyo', subtheme: 'Animes', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'pop-5', slotCode: 'PR-05', title: 'Poster Clássico do Cinema Cult', subtheme: 'Filmes', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'pop-6', slotCode: 'PR-06', title: 'Traços Retrô Animação Clássica', subtheme: 'Desenhos', orientation: 'vertical', defaultFrame: 'Branca Laqueada' },
    ],
  },
  {
    slug: 'fe',
    path: '/fe',
    shortName: 'Fé & Devoção',
    title: 'Coleção Fé & Devoção',
    tagline: 'Arte sacra contemporânea para inspirar paz, gratidão e proteção no lar.',
    description:
      'Impressão em alta definição com detalhes dourados elegantes, moldura em madeira de reflorestamento e vidro opcional de proteção.',
    heroImage: '/src/assets/images/showcase_personalizados_fe_1796752250059.jpg',
    heroImageAlt: 'Ambiente claro em branco e creme com quadros emoldurados em dourado suave',
    subthemes: ['Cristão', 'Jesus', 'Leão de Judá'],
    swatchColors: ['#FFFFFF', '#FAF6EE', '#9E7628'],
    theme: {
      isDark: false,
      pageBg: '#FFFFFF',
      surfaceBg: '#FAF6EE',
      cardBg: '#FFFFFF',
      headerBg: 'rgba(255, 255, 255, 0.95)',
      textPrimary: '#241F16',
      textMuted: '#685E4B',
      borderSubtle: '#EAE2D0',
      accentHex: '#946E22',
      accentSecondaryHex: '#C5A059',
      buttonBg: '#946E22',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#7A5919',
      pillActiveBg: '#946E22',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#F8F3E8',
    },
    artworks: [
      { id: 'fe-1', slotCode: 'FD-01', title: 'Salmo 23 em Tipografia Dourada', subtheme: 'Cristão', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'fe-2', slotCode: 'FD-02', title: 'Luz & Esperança Traço Sacro', subtheme: 'Jesus', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'fe-3', slotCode: 'FD-03', title: 'Leão de Judá Majestade em Ouro', subtheme: 'Leão de Judá', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'fe-4', slotCode: 'FD-04', title: 'Tudo Posso Naquele Que Me Fortalece', subtheme: 'Cristão', orientation: 'horizontal', defaultFrame: 'Madeira Natural' },
      { id: 'fe-5', slotCode: 'FD-05', title: 'O Bom Pastor em Óleo Digital', subtheme: 'Jesus', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'fe-6', slotCode: 'FD-06', title: 'Coroa & Força — Leão de Judá', subtheme: 'Leão de Judá', orientation: 'vertical', defaultFrame: 'Dourada' },
    ],
  },
  {
    slug: 'pet',
    path: '/pet',
    shortName: 'Amor Pet',
    title: 'Coleção Amor Pet',
    tagline: 'Homenageie seu melhor amigo com ilustrações afetivas e retratos sob medida.',
    description:
      'Impressão em alta definição que valoriza cada detalhe da pelagem, moldura em madeira de reflorestamento e envio seguro para todo o Brasil.',
    heroImage: '/src/assets/images/hero_casa_dos_quadros_1796752246913.jpg',
    heroImageAlt: 'Sala de estar acolhedora com quadros decorativos em molduras de madeira clara',
    subthemes: ['Cães', 'Gatos', 'Retratos de Animais'],
    swatchColors: ['#F9F7F2', '#4E6857', '#B87D14'],
    theme: {
      isDark: false,
      pageBg: '#F9F7F2',
      surfaceBg: '#EFECE3',
      cardBg: '#FFFFFF',
      headerBg: 'rgba(249, 247, 242, 0.95)',
      textPrimary: '#222E26',
      textMuted: '#56645A',
      borderSubtle: '#E1DDD2',
      accentHex: '#4E6857',
      accentSecondaryHex: '#B87D14',
      buttonBg: '#4E6857',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#3D5345',
      pillActiveBg: '#B57C14',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#EFECE3',
    },
    artworks: [
      { id: 'pet-1', slotCode: 'AP-01', title: 'Golden Retriever Aquarela Suave', subtheme: 'Cães', orientation: 'vertical', defaultFrame: 'Madeira Natural' },
      { id: 'pet-2', slotCode: 'AP-02', title: 'Felino Minimalista Olhar Âmbar', subtheme: 'Gatos', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'pet-3', slotCode: 'AP-03', title: 'Retrato Personalizado do Seu Pet', subtheme: 'Retratos de Animais', orientation: 'vertical', defaultFrame: 'Madeira Natural' },
      { id: 'pet-4', slotCode: 'AP-04', title: 'Bulldog Francês Traço Contemporâneo', subtheme: 'Cães', orientation: 'vertical', defaultFrame: 'Branca Laqueada' },
      { id: 'pet-5', slotCode: 'AP-05', title: 'Dupla de Gatos Botânicos', subtheme: 'Gatos', orientation: 'horizontal', defaultFrame: 'Madeira Natural' },
      { id: 'pet-6', slotCode: 'AP-06', title: 'Arte Pet com Nome & Data', subtheme: 'Retratos de Animais', orientation: 'vertical', defaultFrame: 'Dourada' },
    ],
  },
  {
    slug: 'empresas',
    path: '/empresas',
    shortName: 'Corporativo & Profissões',
    title: 'Coleção Corporativo & Profissões',
    tagline: 'Autoridade visual e sofisticação para escritórios, clínicas e consultórios.',
    description:
      'Acabamento executivo com impressão em alta definição, vidro antirreflexo opcional e molduras de madeira certificada para ambientes corporativos.',
    heroImage: '/src/assets/images/showcase_pop_corporativo_1796752250181.jpg',
    heroImageAlt: 'Escritório executivo contemporâneo com composição de quadros corporativos e geométricos',
    subthemes: ['Escritórios', 'Consultórios', 'Profissões', 'Motivacionais'],
    swatchColors: ['#0F1E36', '#F1F4F8', '#B59A5B'],
    theme: {
      isDark: false,
      pageBg: '#F1F4F8',
      surfaceBg: '#E4E9F0',
      cardBg: '#FFFFFF',
      headerBg: 'rgba(15, 30, 54, 0.97)',
      textPrimary: '#0F1E36',
      textMuted: '#475569',
      borderSubtle: '#D6DEE8',
      accentHex: '#0F1E36',
      accentSecondaryHex: '#9E8242',
      buttonBg: '#0F1E36',
      buttonText: '#FFFFFF',
      buttonHoverBg: '#1B3154',
      pillActiveBg: '#0F1E36',
      pillActiveText: '#FFFFFF',
      frameBackdrop: '#E8EDF4',
    },
    artworks: [
      { id: 'emp-1', slotCode: 'CP-01', title: 'Arquitetura Geométrica Azul-Marinho', subtheme: 'Escritórios', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
      { id: 'emp-2', slotCode: 'CP-02', title: 'Serenidade & Confiança em Consultório', subtheme: 'Consultórios', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'emp-3', slotCode: 'CP-03', title: 'Direito, Medicina & Engenharia Minimal', subtheme: 'Profissões', orientation: 'vertical', defaultFrame: 'Dourada' },
      { id: 'emp-4', slotCode: 'CP-04', title: 'Visão, Estratégia & Execução', subtheme: 'Motivacionais', orientation: 'horizontal', defaultFrame: 'Preta Fosca' },
      { id: 'emp-5', slotCode: 'CP-05', title: 'Mapa Mundi Executivo Ouro & Marinho', subtheme: 'Escritórios', orientation: 'horizontal', defaultFrame: 'Dourada' },
      { id: 'emp-6', slotCode: 'CP-06', title: 'Constância Gera Excelência', subtheme: 'Motivacionais', orientation: 'vertical', defaultFrame: 'Preta Fosca' },
    ],
  },
];

export function getCollectionBySlug(slug: string): CollectionConfig | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
