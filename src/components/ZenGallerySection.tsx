import { CollectionTheme } from '../data/collections';
import {
  INITIAL_ZEN_ARTWORKS,
  ZEN_SUBTHEMES,
  ZenSubtheme,
} from '../data/zenCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface ZenGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function ZenGallerySection({
  theme,
  compactHeader = false,
}: ZenGallerySectionProps) {
  return (
    <CatalogGallerySection<ZenSubtheme>
      sectionId="quadros-zen"
      storageKey="casa_dos_quadros_zen_v1"
      theme={theme}
      initialArtworks={INITIAL_ZEN_ARTWORKS}
      subthemes={[...ZEN_SUBTHEMES]}
      eyebrow="Categoria Especial · Quadros Zen"
      heading="Quadros Zen, Budas, Mandalas, Reiki e Chakras"
      description="Clique em qualquer quadro para ampliar e conferir os detalhes da arte, selecione tamanho e moldura ou envie suas próprias fotos em fila sem cortes em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros Zen"
      codePrefix="QZ"
      whatsappItemNoun="quadro zen"
      defaultUploadedSubtheme="Budas & Iluminação"
      defaultUploadedFrame="Madeira Natural"
      defaultUploadedSizeId="gf-100x50"
      uploadedTitlePrefix="Quadro Zen Personalizado"
      titleEditPlaceholderLabel="Editar nome da arte zen"
      compactHeader={compactHeader}
    />
  );
}
