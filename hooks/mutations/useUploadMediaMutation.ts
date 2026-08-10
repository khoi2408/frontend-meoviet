import { useMutation } from '@tanstack/react-query';
import { MediaService, UploadedMedia } from '@/services/media.service';

export function useUploadMediaMutation() {
  return useMutation<UploadedMedia[], Error, File[]>({
    mutationFn: (files: File[]) => MediaService.uploadMultiple(files),
  });
}
