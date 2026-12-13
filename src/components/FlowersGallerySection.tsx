import { CollectionTheme } from '../data/collections';
import {
  FLOWERS_SUBTHEMES,
  FlowersSubtheme,
  INITIAL_FLOWERS_ARTWORKS,
} from '../data/flowersCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface FlowersGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function FlowersGallerySection({
  theme,
  compactHeader = false,
}: FlowersGallerySectionProps) {
  return (
    <CatalogGallerySection<FlowersSubtheme>
      sectionId="quadros-de-flores"
      storageKey="casa_dos_quadros_flores_v1"
      theme={theme}
      initialArtworks={INITIAL_FLOWERS_ARTWORKS}
      subthemes={FLOWERS_SUBTHEMES}
      eyebrow="Categoria Especial · Natureza & Flores"
      heading="Quadros de Flores, Árvores da Vida & Natureza"
      description="Clique em qualquer arte para ampliar os detalhes, escolha medida e moldura ou envie suas fotos em fila sequencial sem cortes e com bloqueio contra repetidas em JPG, PNG, WEBP e HEIC."
      categoryLabel="Natureza & Flores"
      codePrefix="QFL"
      whatsappItemNoun="quadro de flores e natureza"
      defaultUploadedSubtheme="Flores & Arranjos 3D"
      defaultUploadedFrame="Madeira Natural"
      defaultUploadedSizeId="gf-120x60"
      uploadedTitlePrefix="Quadro Natureza & Flores Personalizado"
      titleEditPlaceholderLabel="Editar nome do quadro de flores"
      compactHeader={compactHeader}
    />
  );
}
