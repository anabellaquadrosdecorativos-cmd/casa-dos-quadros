export const ACCEPTED_IMAGE_FORMATS =
  'image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
  'image/heic-sequence',
  'image/heif-sequence',
]);

const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp|heic|heif)$/i;
const HEIC_MIME_TYPES = new Set([
  'image/heic',
  'image/heif',
  'image/heic-sequence',
  'image/heif-sequence',
]);
const HEIC_EXTENSION = /\.(heic|heif)$/i;

const HEAVY_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_DIMENSION_PX = 1600;
const COMPRESSED_MAX_BYTES = 550 * 1024; // ~550 KB alvo após compressão
export const BULK_QUEUE_BATCH_SIZE = 4; // 3 a 5 imagens por vez em fila

export function isValidImageFile(file: File): boolean {
  if (file.type && ALLOWED_MIME_TYPES.has(file.type.toLowerCase())) {
    return true;
  }
  return ALLOWED_EXTENSIONS.test(file.name);
}

export function isHeicFile(file: File): boolean {
  if (file.type && HEIC_MIME_TYPES.has(file.type.toLowerCase())) {
    return true;
  }
  return HEIC_EXTENSION.test(file.name);
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler os dados da imagem.'));
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Falha ao converter imagem para visualização.'));
      }
    };
    reader.readAsDataURL(blob);
  });
}

function canvasToBlobAsync(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

async function decodeBlobToBitmapOrImage(
  blob: Blob
): Promise<
  | { kind: 'bitmap'; source: ImageBitmap; width: number; height: number }
  | { kind: 'image'; source: HTMLImageElement; width: number; height: number; objectUrl: string }
> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob);
      return {
        kind: 'bitmap',
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
      };
    } catch {
      // Fallback via HTMLImageElement abaixo
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Arquivo de imagem incompatível ou corrompido.'));
      el.src = objectUrl;
    });
    return {
      kind: 'image',
      source: img,
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      objectUrl,
    };
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    throw err;
  }
}

async function decodeFileForCanvas(file: File): Promise<{
  decoded: Awaited<ReturnType<typeof decodeBlobToBitmapOrImage>>;
  wasHeicConverted: boolean;
}> {
  if (!isHeicFile(file)) {
    const decoded = await decodeBlobToBitmapOrImage(file);
    return { decoded, wasHeicConverted: false };
  }

  // Tenta decodificação nativa primeiro (ex: Safari/iOS)
  try {
    const nativeDecoded = await decodeBlobToBitmapOrImage(file);
    return { decoded: nativeDecoded, wasHeicConverted: true };
  } catch {
    // Converte HEIC/HEIF no navegador via heic2any (carregamento dinâmico sob demanda)
    const mod = await import('heic2any');
    const heic2any = mod.default;
    const converted = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.9,
    });
    const convertedBlob = Array.isArray(converted) ? converted[0] : converted;
    if (!(convertedBlob instanceof Blob)) {
      throw new Error('Não foi possível converter a foto HEIC/HEIF.');
    }
    const decoded = await decodeBlobToBitmapOrImage(convertedBlob);
    return { decoded, wasHeicConverted: true };
  }
}

/**
 * Processa qualquer foto (JPG, PNG, WEBP, HEIC/HEIF) preservando 100% a proporção original.
 * Converte HEIC/HEIF automaticamente e comprime imagens pesadas (> 2MB) ou muito grandes no navegador.
 */
export async function processUploadedImage(file: File): Promise<string> {
  if (!isValidImageFile(file)) {
    throw new Error(`Formato não suportado (${file.name}). Use JPG, PNG, WEBP ou HEIC/HEIF.`);
  }

  const isHeavy = file.size > HEAVY_FILE_BYTES;
  const { decoded, wasHeicConverted } = await decodeFileForCanvas(file);

  try {
    const { width, height } = decoded;
    if (!width || !height) {
      return await blobToDataUrl(file);
    }

    const needsResize = width > MAX_DIMENSION_PX || height > MAX_DIMENSION_PX;

    // Arquivos pequenos (<= 2MB), dimensões adequadas e que já estão em JPG/PNG/WEBP não precisam re-encoding
    if (!isHeavy && !needsResize && !wasHeicConverted) {
      return await blobToDataUrl(file);
    }

    const initialScale = Math.min(1, MAX_DIMENSION_PX / Math.max(width, height));
    const targetW = Math.max(1, Math.round(width * initialScale));
    const targetH = Math.max(1, Math.round(height * initialScale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return await blobToDataUrl(file);
    }

    ctx.drawImage(decoded.source, 0, 0, targetW, targetH);

    // WebP preserva transparência (PNG) e comprime muito melhor que JPEG; fallback para JPEG se necessário
    let outputBlob =
      (await canvasToBlobAsync(canvas, 'image/webp', 0.84)) ??
      (await canvasToBlobAsync(canvas, 'image/jpeg', 0.86));

    // Se a imagem original era muito pesada e o resultado ainda ficou grande, aplica passo suave extra
    if (outputBlob && outputBlob.size > COMPRESSED_MAX_BYTES) {
      const reducedBlob =
        (await canvasToBlobAsync(canvas, 'image/webp', 0.72)) ??
        (await canvasToBlobAsync(canvas, 'image/jpeg', 0.76));
      if (reducedBlob && reducedBlob.size < outputBlob.size) {
        outputBlob = reducedBlob;
      }
    }

    // Libera memória do canvas imediatamente
    canvas.width = 0;
    canvas.height = 0;

    if (!outputBlob) {
      return await blobToDataUrl(file);
    }

    return await blobToDataUrl(outputBlob);
  } finally {
    if (decoded.kind === 'bitmap') {
      decoded.source.close();
    } else {
      URL.revokeObjectURL(decoded.objectUrl);
    }
  }
}

function yieldToUiThread(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

function loadImageElementFromUrl(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!url.startsWith('data:') && !url.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Não foi possível ler imagem para análise de duplicatas.'));
    img.src = url;
  });
}

function computeSignatureFromSource(
  source: CanvasImageSource,
  width: number,
  height: number
): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx || !width || !height) {
    return '';
  }

  const computeGrayGrid = (w: number, h: number): number[] => {
    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(source, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    const gray: number[] = [];
    for (let i = 0; i < data.length; i += 4) {
      gray.push(Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]));
    }
    return gray;
  };

  // 1) 64-bit horizontal dHash (9x8)
  const hGrid = computeGrayGrid(9, 8);
  let bits = '';
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const left = hGrid[y * 9 + x];
      const right = hGrid[y * 9 + x + 1];
      bits += left > right ? '1' : '0';
    }
  }

  // 2) 64-bit vertical dHash (8x9)
  const vGrid = computeGrayGrid(8, 9);
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const top = vGrid[y * 8 + x];
      const bottom = vGrid[(y + 1) * 8 + x];
      bits += top > bottom ? '1' : '0';
    }
  }

  let dhashHex = '';
  for (let i = 0; i < bits.length; i += 4) {
    dhashHex += Number.parseInt(bits.slice(i, i + 4), 2).toString(16);
  }

  // 3) 4x4 RGB fingerprint (16 cells * 3 channels = 48 bytes -> 96 hex chars)
  canvas.width = 4;
  canvas.height = 4;
  ctx.clearRect(0, 0, 4, 4);
  ctx.drawImage(source, 0, 0, 4, 4);
  const rgbData = ctx.getImageData(0, 0, 4, 4).data;
  let rgbHex = '';
  for (let i = 0; i < rgbData.length; i += 4) {
    rgbHex +=
      rgbData[i].toString(16).padStart(2, '0') +
      rgbData[i + 1].toString(16).padStart(2, '0') +
      rgbData[i + 2].toString(16).padStart(2, '0');
  }

  // Libera memória do canvas
  canvas.width = 0;
  canvas.height = 0;

  const aspectScaled = Math.round((width / height) * 1000);
  return `${aspectScaled}:${dhashHex}:${rgbHex}`;
}

export async function computeImageSignatureFromUrl(imageUrl: string): Promise<string> {
  if (!imageUrl) return '';
  try {
    const img = await loadImageElementFromUrl(imageUrl);
    return computeSignatureFromSource(
      img,
      img.naturalWidth || img.width,
      img.naturalHeight || img.height
    );
  } catch {
    return '';
  }
}

interface ParsedSignature {
  aspect: number;
  dhashHex: string;
  rgbBytes: number[];
}

function parseSignature(sig: string): ParsedSignature | null {
  const parts = sig.split(':');
  if (parts.length !== 3) return null;
  const aspect = Number.parseInt(parts[0], 10);
  const dhashHex = parts[1];
  const rgbHex = parts[2];
  if (!Number.isFinite(aspect) || aspect <= 0 || dhashHex.length !== 32 || rgbHex.length !== 96) {
    return null;
  }
  const rgbBytes: number[] = [];
  for (let i = 0; i < rgbHex.length; i += 2) {
    rgbBytes.push(Number.parseInt(rgbHex.slice(i, i + 2), 16));
  }
  return { aspect, dhashHex, rgbBytes };
}

const POPCOUNT_NIBBLE = [0, 1, 1, 2, 1, 2, 2, 3, 1, 2, 2, 3, 2, 3, 3, 4];

function hexHammingDistance(hexA: string, hexB: string): number {
  let dist = 0;
  for (let i = 0; i < hexA.length; i++) {
    const a = Number.parseInt(hexA[i], 16);
    const b = Number.parseInt(hexB[i], 16);
    dist += POPCOUNT_NIBBLE[a ^ b];
  }
  return dist;
}

/**
 * Compara duas assinaturas visuais para identificar fotos idênticas, renomeadas
 * ou re-comprimidas (JPG/PNG/WEBP/HEIC) sem gerar falsos positivos entre artes distintas.
 */
export function areImageSignaturesDuplicate(sigA?: string, sigB?: string): boolean {
  if (!sigA || !sigB) return false;
  if (sigA === sigB) return true;

  const a = parseSignature(sigA);
  const b = parseSignature(sigB);
  if (!a || !b) return false;

  const aspectDiff = Math.abs(a.aspect - b.aspect) / Math.max(a.aspect, b.aspect);
  if (aspectDiff > 0.05) return false;

  const dhashDist = hexHammingDistance(a.dhashHex, b.dhashHex);
  if (dhashDist > 4) return false;

  let totalDiff = 0;
  let maxCellDiff = 0;
  for (let i = 0; i < a.rgbBytes.length; i++) {
    const diff = Math.abs(a.rgbBytes[i] - b.rgbBytes[i]);
    totalDiff += diff;
    if (diff > maxCellDiff) maxCellDiff = diff;
  }
  const meanDiff = totalDiff / a.rgbBytes.length;

  return meanDiff <= 6 && maxCellDiff <= 18;
}

export interface BulkUploadProgress {
  processed: number;
  total: number;
  succeeded: number;
  failed: number;
  duplicatesSkipped: number;
  currentFileName: string;
}

export interface BulkProcessedItem {
  file: File;
  dataUrl: string;
  signature: string;
  originalIndex: number;
}

/**
 * Executa o envio/processamento de dezenas ou centenas de imagens em fila controlada
 * (lotes sequenciais de 4 imagens por vez), liberando a interface a cada lote para não travar o navegador.
 */
export async function processBulkImageQueue({
  files,
  batchSize = BULK_QUEUE_BATCH_SIZE,
  signal,
  existingSignatures = [],
  existingUrls = [],
  onBatchComplete,
  onProgress,
}: {
  files: File[];
  batchSize?: number;
  signal?: AbortSignal;
  existingSignatures?: string[];
  existingUrls?: string[];
  onBatchComplete: (items: BulkProcessedItem[]) => void;
  onProgress: (progress: BulkUploadProgress) => void;
}): Promise<{
  succeeded: number;
  failed: number;
  duplicatesSkipped: number;
  cancelled: boolean;
}> {
  const total = files.length;
  let processed = 0;
  let succeeded = 0;
  let failed = 0;
  let duplicatesSkipped = 0;
  let cancelled = false;

  const acceptedSignatures = existingSignatures.filter(Boolean);
  const acceptedUrls = new Set(existingUrls.filter(Boolean));

  for (let start = 0; start < total; start += batchSize) {
    if (signal?.aborted) {
      cancelled = true;
      break;
    }

    const slice = files.slice(start, start + batchSize);
    const processedSlice: Array<{
      file: File;
      dataUrl: string;
      signature: string;
      originalIndex: number;
    } | null> = await Promise.all(
      slice.map(async (file, offset) => {
        if (signal?.aborted) return null;
        try {
          const dataUrl = await processUploadedImage(file);
          const signature = await computeImageSignatureFromUrl(dataUrl);
          return {
            file,
            dataUrl,
            signature,
            originalIndex: start + offset,
          };
        } catch {
          failed += 1;
          return null;
        }
      })
    );

    const batchResults: BulkProcessedItem[] = [];
    for (const item of processedSlice) {
      if (signal?.aborted) break;
      if (item) {
        const isUrlDup = acceptedUrls.has(item.dataUrl);
        const isVisualDup =
          Boolean(item.signature) &&
          acceptedSignatures.some((sig) => areImageSignaturesDuplicate(sig, item.signature));

        if (isUrlDup || isVisualDup) {
          duplicatesSkipped += 1;
        } else {
          acceptedUrls.add(item.dataUrl);
          if (item.signature) {
            acceptedSignatures.push(item.signature);
          }
          succeeded += 1;
          batchResults.push(item);
        }
      }
      processed += 1;
    }

    const lastFile = slice[slice.length - 1];
    onProgress({
      processed,
      total,
      succeeded,
      failed,
      duplicatesSkipped,
      currentFileName: lastFile ? lastFile.name : '',
    });

    if (batchResults.length > 0 && !signal?.aborted) {
      batchResults.sort((a, b) => a.originalIndex - b.originalIndex);
      onBatchComplete(batchResults);
    }

    // Dá respiro à thread principal do navegador antes do próximo lote de 4 imagens
    await yieldToUiThread();
  }

  return { succeeded, failed, duplicatesSkipped, cancelled };
}
