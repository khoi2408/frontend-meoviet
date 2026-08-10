import { useState, useEffect } from 'react';
import { getProcessedImageUrl } from '@/utils/image-processor';

export function useProcessedImage(imageSrc: string): string {
  const [src, setSrc] = useState<string>(imageSrc);

  useEffect(() => {
    let active = true;
    setSrc(imageSrc);
    getProcessedImageUrl(imageSrc).then((processedSrc) => {
      if (active) {
        setSrc(processedSrc);
      }
    });
    return () => {
      active = false;
    };
  }, [imageSrc]);

  return src;
}
