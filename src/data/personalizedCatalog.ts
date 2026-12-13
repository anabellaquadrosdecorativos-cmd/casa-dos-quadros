import { CatalogArtwork } from './catalogTypes';

export const PERSONALIZED_SUBTHEMES = [
  'Todos',
  'Família & Pets',
  'Bebês & Crianças',
  'Casais & Momentos',
  'Retratos Artísticos',
] as const;

export type PersonalizedSubtheme = (typeof PERSONALIZED_SUBTHEMES)[number];

export type PersonalizedArtwork = CatalogArtwork<Exclude<PersonalizedSubtheme, 'Todos'>>;

export const INITIAL_PERSONALIZED_ARTWORKS: PersonalizedArtwork[] = [
  {
    id: 'pers-01',
    code: 'QP-01',
    title: 'Retrato Personalizado Casal com Dois Cães e Gato em Arte Azul',
    subtheme: 'Família & Pets',
    imageUrl: '/assets/aistudio/personalizadas__1__ce2873b7.webp',
    defaultFrame: 'Preta Fosca',
    defaultSizeId: 'gf-120x60',
  },
  {
    id: 'pers-02',
    code: 'QP-02',
    title: 'Quadro Personalizado Bebê com Touca Amarela em Grande Formato',
    subtheme: 'Bebês & Crianças',
    imageUrl: '/assets/aistudio/personalizadas__2__976201c0.webp',
    defaultFrame: 'Branca Laqueada',
    defaultSizeId: 'gf-150x100',
  },
  {
    id: 'pers-03',
    code: 'QP-03',
    title: 'Mosaico Pop Art Casal com Gato, Buldogue e Husky',
    subtheme: 'Família & Pets',
    imageUrl: '/assets/aistudio/personalizadas__3__c6918ce5.webp',
    defaultFrame: 'Madeira Natural',
    defaultSizeId: 'gf-100x50',
  },
  {
    id: 'pers-04',
    code: 'QP-04',
    title: 'Retrato Pet Samoieda Branco com Fundo Geométrico Vinho',
    subtheme: 'Família & Pets',
    imageUrl: '/assets/aistudio/personalizadas__4__d64bffac.webp',
    defaultFrame: 'Preta Fosca',
    defaultSizeId: 'gf-120x60',
  },
  {
    id: 'pers-05',
    code: 'QP-05',
    title: 'Quadro Personalizado Bebê com Touca Lilás em Tela Borda Infinita',
    subtheme: 'Bebês & Crianças',
    imageUrl: '/assets/aistudio/personalizadas__5__255e8ca1.webp',
    defaultFrame: 'Branca Laqueada',
    defaultSizeId: 'gf-150x100',
  },
  {
    id: 'pers-06',
    code: 'QP-06',
    title: 'Quadro Personalizado Casal ao Pôr do Sol em Borda Infinita',
    subtheme: 'Casais & Momentos',
    imageUrl: '/assets/aistudio/personalizadas__6__29a27681.webp',
    defaultFrame: 'Madeira Natural',
    defaultSizeId: 'gf-120x60',
  },
  {
    id: 'pers-07',
    code: 'QP-07',
    title: 'Retrato Geométrico Colorido com Três Cães',
    subtheme: 'Família & Pets',
    imageUrl: '/assets/aistudio/personalizadas__7__d8e91e79.webp',
    defaultFrame: 'Madeira Natural',
    defaultSizeId: 'gf-100x50',
  },
  {
    id: 'pers-08',
    code: 'QP-08',
    title: 'Quadro Personalizado Tutor e Buldogue em Grande Formato',
    subtheme: 'Família & Pets',
    imageUrl: '/assets/aistudio/personalizadas__8__d2090f13.webp',
    defaultFrame: 'Preta Fosca',
    defaultSizeId: 'gf-120x60',
  },
  {
    id: 'pers-09',
    code: 'QP-09',
    title: 'Retrato Artístico Feminino com Efeito Splash Cobre',
    subtheme: 'Retratos Artísticos',
    imageUrl: '/assets/aistudio/personalizadas__9__7f8abedf.webp',
    defaultFrame: 'Dourada',
    defaultSizeId: 'gf-120x60',
  },
];
