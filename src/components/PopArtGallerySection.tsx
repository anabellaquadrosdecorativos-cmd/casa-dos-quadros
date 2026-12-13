import { CollectionTheme } from '../data/collections';
import {
  INITIAL_POPART_ARTWORKS,
  POPART_SUBTHEMES,
  PopArtSubtheme,
} from '../data/popArtCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface PopArtGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function PopArtGallerySection({
  theme,
  compactHeader = false,
}: PopArtGallerySectionProps) {
  return (
    <CatalogGallerySection<PopArtSubtheme>
      sectionId="quadros-pop-art"
      storageKey="casa_dos_quadros_pop_art_v1"
      theme={theme}
      initialArtworks={INITIAL_POPART_ARTWORKS}
      subthemes={POPART_SUBTHEMES}
      eyebrow="Categoria Especial · Quadros Pop Art"
      heading="Quadros Pop Art, Street Art, Geek & Mapas"
      description="Clique em qualquer arte para ampliar os detalhes, escolha medida e moldura ou envie suas fotos em fila sequencial sem cortes e com bloqueio contra repetidas em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros Pop Art"
      codePrefix="QPA"
      whatsappItemNoun="quadro Pop Art"
      defaultUploadedSubtheme="Street Art, Moda & Mapas"
      defaultUploadedFrame="Preta Fosca"
      defaultUploadedSizeId="gf-120x60"
      uploadedTitlePrefix="Quadro Pop Art Personalizado"
      titleEditPlaceholderLabel="Editar nome do quadro Pop Art"
      compactHeader={compactHeader}
    />
  );
}
