import { CollectionTheme } from '../data/collections';
import {
  CHRISTIAN_SUBTHEMES,
  ChristianSubtheme,
  INITIAL_CHRISTIAN_ARTWORKS,
} from '../data/christianCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface ChristianGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function ChristianGallerySection({
  theme,
  compactHeader = false,
}: ChristianGallerySectionProps) {
  return (
    <CatalogGallerySection<ChristianSubtheme>
      sectionId="quadros-cristaos"
      storageKey="casa_dos_quadros_cristaos_v1"
      theme={theme}
      initialArtworks={INITIAL_CHRISTIAN_ARTWORKS}
      subthemes={CHRISTIAN_SUBTHEMES}
      eyebrow="Categoria Especial · Quadros Cristãos"
      heading="Quadros Cristãos com Arte em Alta Definição"
      description="Clique em qualquer foto para ampliar os detalhes, escolha tamanho e cor da moldura ou envie quantas fotos desejar em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros Cristãos"
      codePrefix="QC"
      whatsappItemNoun="quadro cristão"
      defaultUploadedSubtheme="Fé & Devoção"
      defaultUploadedFrame="Dourada"
      defaultUploadedSizeId="cl-40x30"
      uploadedTitlePrefix="Quadro Cristão Personalizado"
      titleEditPlaceholderLabel="Editar nome do quadro ou versículo"
      compactHeader={compactHeader}
    />
  );
}
