import { CollectionTheme } from '../data/collections';
import {
  INITIAL_MUSIC_ARTWORKS,
  MUSIC_SUBTHEMES,
  MusicSubtheme,
} from '../data/musicCatalog';
import { CatalogGallerySection } from './CatalogGallerySection';

interface MusicGallerySectionProps {
  theme: CollectionTheme;
  compactHeader?: boolean;
}

export function MusicGallerySection({
  theme,
  compactHeader = false,
}: MusicGallerySectionProps) {
  return (
    <CatalogGallerySection<MusicSubtheme>
      sectionId="quadros-de-musica"
      storageKey="casa_dos_quadros_musica_v1"
      theme={theme}
      initialArtworks={INITIAL_MUSIC_ARTWORKS}
      subthemes={MUSIC_SUBTHEMES}
      eyebrow="Categoria Especial · Quadros de Música"
      heading="Quadros de Música, Rock, Jazz & Instrumentos"
      description="Clique em qualquer quadro para ampliar e ver cada detalhe da arte, escolha medida e moldura ou envie suas fotos em fila sequencial sem cortes e com bloqueio contra repetidas em JPG, PNG, WEBP e HEIC."
      categoryLabel="Quadros de Música"
      codePrefix="QM"
      whatsappItemNoun="quadro de música"
      defaultUploadedSubtheme="Bandas & Lendas do Rock"
      defaultUploadedFrame="Preta Fosca"
      defaultUploadedSizeId="gf-100x50"
      uploadedTitlePrefix="Quadro de Música Personalizado"
      titleEditPlaceholderLabel="Editar nome do quadro de música"
      compactHeader={compactHeader}
    />
  );
}
