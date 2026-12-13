import { CollectionTheme } from '../data/collections';
import {
  INITIAL_PERSONALIZED_ARTWORKS,
  PERSONALIZED_SUBTHEMES,
  PersonalizedSubtheme,
} from '../data/personalizedCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface PersonalizedGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function PersonalizedGallerySection({
  theme,
  compactHeader = false,
}: PersonalizedGallerySectionProps) {
  return (
    <CatalogGallerySection<PersonalizedSubtheme>
      sectionId="quadros-personalizados"
      storageKey="casa_dos_quadros_personalizados_v1"
      theme={theme}
      initialArtworks={INITIAL_PERSONALIZED_ARTWORKS}
      subthemes={PERSONALIZED_SUBTHEMES}
      eyebrow="Categoria Especial · Quadros Personalizados"
      heading="Quadros Personalizados com Suas Fotos"
      description="Clique em qualquer modelo para ampliar, escolha medida e moldura ou envie suas próprias fotos em fila sequencial sem cortes e com bloqueio de imagens repetidas em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros Personalizados"
      codePrefix="QP"
      whatsappItemNoun="quadro personalizado"
      defaultUploadedSubtheme="Família & Pets"
      defaultUploadedFrame="Madeira Natural"
      defaultUploadedSizeId="gf-120x60"
      uploadedTitlePrefix="Quadro Personalizado com Foto"
      titleEditPlaceholderLabel="Editar nome do quadro personalizado"
      compactHeader={compactHeader}
    />
  );
}
