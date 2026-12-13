import { CollectionTheme } from '../data/collections';
import {
  ABSTRACT_SUBTHEMES,
  AbstractSubtheme,
  INITIAL_ABSTRACT_ARTWORKS,
} from '../data/abstractCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface AbstractGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function AbstractGallerySection({
  theme,
  compactHeader = false,
}: AbstractGallerySectionProps) {
  return (
    <CatalogGallerySection<AbstractSubtheme>
      sectionId="quadros-abstratos"
      storageKey="casa_dos_quadros_abstratos_v1"
      theme={theme}
      initialArtworks={INITIAL_ABSTRACT_ARTWORKS}
      subthemes={ABSTRACT_SUBTHEMES}
      eyebrow="Categoria Especial · Quadros Abstratos"
      heading="Quadros Abstratos, Texturizados e Paisagens"
      description="Clique em qualquer quadro para ampliar e apreciar texturas e pinceladas em alta definição, escolha medida e moldura ou envie centenas de fotos em fila sem cortes em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros Abstratos"
      codePrefix="QA"
      whatsappItemNoun="quadro abstrato"
      defaultUploadedSubtheme="Abstratos & Geométricos"
      defaultUploadedFrame="Madeira Natural"
      defaultUploadedSizeId="gf-100x50"
      uploadedTitlePrefix="Quadro Abstrato Personalizado"
      titleEditPlaceholderLabel="Editar nome da arte abstrata"
      compactHeader={compactHeader}
    />
  );
}
