import { Dimension } from '../types';

interface ProductPagePreset extends Dimension {
  id: string;
  name: string;
  safeArea: Dimension & { x: number; y: number };
}

// Apple App Store Connect creative asset image specifications.
export const PRODUCT_PAGE_PRESETS: readonly ProductPagePreset[] = [
  {
    id: 'header',
    name: 'Header',
    width: 3840,
    height: 1646,
    safeArea: { x: 1097, y: 493, width: 1646, height: 661 }
  },
  {
    id: 'search-results',
    name: 'Search Results',
    width: 3840,
    height: 2560,
    safeArea: { x: 836, y: 765, width: 2168, height: 1030 }
  },
  {
    id: 'universal',
    name: 'Universal',
    width: 5244,
    height: 2950,
    safeArea: { x: 1921, y: 660, width: 1402, height: 962 }
  }
];

export const renderProductPageImage = async (file: File, { width, height }: Dimension): Promise<Blob> => {
  const sourceUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = sourceUrl;
    await image.decode();

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Could not create an image canvas.');

    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.imageSmoothingQuality = 'high';

    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const imageWidth = image.naturalWidth * scale;
    const imageHeight = image.naturalHeight * scale;
    context.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight);

    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
    canvas.width = 0;
    canvas.height = 0;
    if (!blob) throw new Error('Could not encode the PNG.');
    return blob;
  } finally {
    URL.revokeObjectURL(sourceUrl);
  }
};
