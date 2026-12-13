import { CollectionTheme } from '../data/collections';
import {
  INITIAL_SANTA_CEIA_ARTWORKS,
  SANTA_CEIA_SUBTHEMES,
  SantaCeiaSubtheme,
} from '../data/santaCeiaCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface SantaCeiaGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function SantaCeiaGallerySection({
  theme,
  compactHeader = false,
}: SantaCeiaGallerySectionProps) {
  return (
    <CatalogGallerySection<SantaCeiaSubtheme>
      sectionId="santa-ceia"
      storageKey="casa_dos_quadros_santa_ceia_v1"
      theme={theme}
      initialArtworks={INITIAL_SANTA_CEIA_ARTWORKS}
      subthemes={SANTA_CEIA_SUBTHEMES}
      eyebrow="Categoria Especial · Santa Ceia"
      heading="Quadros Santa Ceia em Alta Definição"
      description="Clique em qualquer arte para ampliar os detalhes, escolha medida e moldura ou envie suas fotos em fila sequencial sem cortes e com bloqueio contra repetidas em JPG, PNG, WEBP e HEIC."
      categoryLabel="Santa Ceia"
      codePrefix="SC"
      whatsappItemNoun="quadro da Santa Ceia"
      defaultUploadedSubtheme="Clássica & Renascentista"
      defaultUploadedFrame="Dourada"
      defaultUploadedSizeId="gf-120x60"
      uploadedTitlePrefix="Quadro Santa Ceia Personalizado"
      titleEditPlaceholderLabel="Editar nome do quadro Santa Ceia"
      compactHeader={compactHeader}
    />
  );
}
