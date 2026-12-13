import { CollectionTheme } from '../data/collections';
import {
  INITIAL_KITCHEN_ARTWORKS,
  KITCHEN_SUBTHEMES,
  KitchenSubtheme,
} from '../data/kitchenCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface KitchenGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function KitchenGallerySection({
  theme,
  compactHeader = false,
}: KitchenGallerySectionProps) {
  return (
    <CatalogGallerySection<KitchenSubtheme>
      sectionId="quadros-de-cozinha"
      storageKey="casa_dos_quadros_cozinha_v1"
      theme={theme}
      initialArtworks={INITIAL_KITCHEN_ARTWORKS}
      subthemes={KITCHEN_SUBTHEMES}
      eyebrow="Categoria Especial · Quadros de Cozinha"
      heading="Quadros de Cozinha, Temperos, Café & Área Gourmet"
      description="Clique em qualquer arte para ampliar os detalhes, escolha medida e moldura ou envie suas fotos em fila sequencial sem cortes e com bloqueio contra repetidas em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros de Cozinha"
      codePrefix="QCZ"
      whatsappItemNoun="quadro de cozinha"
      defaultUploadedSubtheme="Temperos & Especiarias"
      defaultUploadedFrame="Madeira Natural"
      defaultUploadedSizeId="gf-100x50"
      uploadedTitlePrefix="Quadro de Cozinha Personalizado"
      titleEditPlaceholderLabel="Editar nome do quadro de cozinha"
      compactHeader={compactHeader}
    />
  );
}
