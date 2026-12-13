import { CollectionTheme } from '../data/collections';
import {
  CAR_SUBTHEMES,
  CarSubtheme,
  INITIAL_CAR_ARTWORKS,
} from '../data/carsCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface CarsGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function CarsGallerySection({
  theme,
  compactHeader = false,
}: CarsGallerySectionProps) {
  return (
    <CatalogGallerySection<CarSubtheme>
      sectionId="quadros-de-carros"
      storageKey="casa_dos_quadros_carros_v1"
      theme={theme}
      initialArtworks={INITIAL_CAR_ARTWORKS}
      subthemes={CAR_SUBTHEMES}
      eyebrow="Categoria Especial · Quadros de Carros"
      heading="Quadros de Carros, Fórmula 1 e Clássicos"
      description="Clique em qualquer arte para ampliar os detalhes dos veículos, escolha a medida e a cor da moldura ou envie quantas fotos desejar em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros de Carros"
      codePrefix="CA"
      whatsappItemNoun="quadro automotivo"
      defaultUploadedSubtheme="Superesportivos"
      defaultUploadedFrame="Preta Fosca"
      defaultUploadedSizeId="gf-100x50"
      uploadedTitlePrefix="Quadro de Carro Personalizado"
      titleEditPlaceholderLabel="Editar modelo ou nome do carro"
      compactHeader={compactHeader}
    />
  );
}
