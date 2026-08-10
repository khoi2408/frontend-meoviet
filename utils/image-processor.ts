/**
 * Processes an image URL by scaling it to 0.7 times its original size.
 * Caches the processed result (data URL) for images with filenames ending in -2, -3, or -4.
 */

export async function getProcessedImageUrl(imageSrc: string): Promise<string> {
  // If we are on the server-side, return the original source
  if (typeof window === 'undefined') {
    return imageSrc;
  }

  try {
    const resized = await resizeImage(imageSrc, 0.7);
    return resized;
  } catch (err) {
    console.error('Error processing image:', err);
    return imageSrc; // Fallback to original
  }
}

function resizeImage(src: string, scale: number): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(src);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      try {
        const dataUrl = canvas.toDataURL('image/png');
        resolve(dataUrl);
      } catch (err) {
        console.error('Failed to get canvas data URL:', err);
        resolve(src);
      }
    };
    img.onerror = (err) => {
      console.error('Failed to load image for resizing:', src, err);
      resolve(src);
    };
    img.src = src;
  });
}
