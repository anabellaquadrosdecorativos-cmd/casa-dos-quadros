import { CatalogArtwork } from './catalogTypes';
import { INITIAL_CHRISTIAN_ARTWORKS } from './christianCatalog';
import { INITIAL_CAR_ARTWORKS } from './carsCatalog';
import { INITIAL_ABSTRACT_ARTWORKS } from './abstractCatalog';
import { INITIAL_ZEN_ARTWORKS } from './zenCatalog';
import { INITIAL_LIONS_ARTWORKS } from './lionsCatalog';
import { INITIAL_PERSONALIZED_ARTWORKS } from './personalizedCatalog';
import { INITIAL_FLOWERS_ARTWORKS } from './flowersCatalog';
import { INITIAL_SANTA_CEIA_ARTWORKS } from './santaCeiaCatalog';
import { INITIAL_MUSIC_ARTWORKS } from './musicCatalog';
import { INITIAL_POPART_ARTWORKS } from './popArtCatalog';
import { INITIAL_KITCHEN_ARTWORKS } from './kitchenCatalog';
import { COLLECTIONS } from './collections';

export interface AdminCatalogCategory {
  id: string;
  label: string;
  storageKey: string;
  route: string;
  initialArtworks: CatalogArtwork[];
}

const petCollection = COLLECTIONS.find((c) => c.slug === 'pet');

export const INITIAL_PET_ARTWORKS: CatalogArtwork[] = (petCollection?.artworks ?? []).map(
  (item) => ({
    id: item.id,
    code: item.slotCode,
    title: item.title,
    subtheme: item.subtheme,
    imageUrl: item.imageUrl ?? '',
    defaultFrame: item.defaultFrame,
    defaultSizeId: 'cl-40x30',
  })
);

export const ADMIN_CATALOG_CATEGORIES: AdminCatalogCategory[] = [
  {
    id: 'cristaos',
    label: 'Cristãos',
    storageKey: 'casa_dos_quadros_cristaos_v1',
    route: '/quadros-cristaos',
    initialArtworks: INITIAL_CHRISTIAN_ARTWORKS,
  },
  {
    id: 'carros',
    label: 'Carros',
    storageKey: 'casa_dos_quadros_carros_v1',
    route: '/quadros-de-carros',
    initialArtworks: INITIAL_CAR_ARTWORKS,
  },
  {
    id: 'abstratos',
    label: 'Abstratos',
    storageKey: 'casa_dos_quadros_abstratos_v1',
    route: '/quadros-abstratos',
    initialArtworks: INITIAL_ABSTRACT_ARTWORKS,
  },
  {
    id: 'zen',
    label: 'Zen',
    storageKey: 'casa_dos_quadros_zen_v1',
    route: '/quadros-zen',
    initialArtworks: INITIAL_ZEN_ARTWORKS,
  },
  {
    id: 'leoes',
    label: 'Família de Leões',
    storageKey: 'casa_dos_quadros_familia_leoes_v1',
    route: '/familia-de-leoes',
    initialArtworks: INITIAL_LIONS_ARTWORKS,
  },
  {
    id: 'personalizados',
    label: 'Personalizados',
    storageKey: 'casa_dos_quadros_personalizados_v1',
    route: '/quadros-personalizados',
    initialArtworks: INITIAL_PERSONALIZED_ARTWORKS,
  },
  {
    id: 'pet',
    label: 'Pet',
    storageKey: 'casa_dos_quadros_pet_v1',
    route: '/pet',
    initialArtworks: INITIAL_PET_ARTWORKS,
  },
  {
    id: 'flores',
    label: 'Natureza e Flores',
    storageKey: 'casa_dos_quadros_flores_v1',
    route: '/quadros-de-flores',
    initialArtworks: INITIAL_FLOWERS_ARTWORKS,
  },
  {
    id: 'santaceia',
    label: 'Santa Ceia',
    storageKey: 'casa_dos_quadros_santa_ceia_v1',
    route: '/santa-ceia',
    initialArtworks: INITIAL_SANTA_CEIA_ARTWORKS,
  },
  {
    id: 'musica',
    label: 'Música',
    storageKey: 'casa_dos_quadros_musica_v1',
    route: '/quadros-de-musica',
    initialArtworks: INITIAL_MUSIC_ARTWORKS,
  },
  {
    id: 'popart',
    label: 'Pop Art',
    storageKey: 'casa_dos_quadros_pop_art_v1',
    route: '/quadros-pop-art',
    initialArtworks: INITIAL_POPART_ARTWORKS,
  },
  {
    id: 'cozinha',
    label: 'Cozinha',
    storageKey: 'casa_dos_quadros_cozinha_v1',
    route: '/quadros-de-cozinha',
    initialArtworks: INITIAL_KITCHEN_ARTWORKS,
  },
];

export function getAdminCategoryByRoute(pathname: string): AdminCatalogCategory | undefined {
  return ADMIN_CATALOG_CATEGORIES.find((c) => c.route === pathname);
}
