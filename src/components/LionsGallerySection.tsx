import { CollectionTheme } from '../data/collections';
import {
  INITIAL_LIONS_ARTWORKS,
  LIONS_SUBTHEMES,
  LionsSubtheme,
} from '../data/lionsCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface LionsGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function LionsGallerySection({
  theme,
  compactHeader = false,
}: LionsGallerySectionProps) {
  return (
    <CatalogGallerySection<LionsSubtheme>
      sectionId="familia-de-leoes"
      storageKey="casa_dos_quadros_familia_leoes_v1"
      theme={theme}
      initialArtworks={INITIAL_LIONS_ARTWORKS}
      subthemes={LIONS_SUBTHEMES}
      eyebrow="Categoria Especial · Família de Leões"
      heading="Quadros Família de Leões em Alta Definição"
      description="Clique em qualquer quadro para ampliar os detalhes, escolha medida e moldura ou envie suas fotos em fila sequencial sem cortes e com bloqueio de imagens repetidas em JPG, PNG, WEBP e HEIC."
      categoryLabel="Família de Leões"
      codePrefix="FL"
      whatsappItemNoun="quadro Família de Leões"
      defaultUploadedSubtheme="Família & Filhotes"
      defaultUploadedFrame="Preta Fosca"
      defaultUploadedSizeId="gf-120x60"
      uploadedTitlePrefix="Quadro Família de Leões Personalizado"
      titleEditPlaceholderLabel="Editar nome do quadro Família de Leões"
      compactHeader={compactHeader}
    />
  );
}
