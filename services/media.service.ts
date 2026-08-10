import { axiosInstance } from '@/api/axios';

export interface UploadedMedia {
  url: string;
  type: 'IMAGE' | 'VIDEO';
}

const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50MB

function validateFile(file: File) {
  const isImage = file.type.startsWith('image/');
  const isVideo = file.type.startsWith('video/');

  if (!isImage && !isVideo) {
    throw new Error(`Định dạng file "${file.name}" không được hỗ trợ. Chỉ cho phép hình ảnh hoặc video.`);
  }

  if (isImage && file.size > MAX_IMAGE_SIZE) {
    throw new Error(`Dung lượng ảnh "${file.name}" quá lớn (tối đa 10MB).`);
  }

  if (isVideo && file.size > MAX_VIDEO_SIZE) {
    throw new Error(`Dung lượng video "${file.name}" quá lớn (tối đa 50MB).`);
  }
}

export const MediaService = {
  async uploadAvatar(file: File): Promise<UploadedMedia> {
    validateFile(file);
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await axiosInstance.post<UploadedMedia>('/media/upload/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  async uploadPost(files: File[]): Promise<UploadedMedia[]> {
    if (!files || files.length === 0) return [];
    files.forEach(validateFile);

    const formData = new FormData();
    for (const file of files) {
      formData.append('files', file);
    }
    const { data } = await axiosInstance.post<UploadedMedia[]>('/media/upload/post', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  async uploadComment(file: File): Promise<UploadedMedia> {
    validateFile(file);
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await axiosInstance.post<UploadedMedia>('/media/upload/comment', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return data;
  },

  // Keep for backward compatibility with post creation pages
  async uploadFile(file: File): Promise<UploadedMedia> {
    const results = await this.uploadPost([file]);
    if (results.length === 0) throw new Error('Tải lên thất bại');
    return results[0];
  },

  async uploadMultiple(files: File[]): Promise<UploadedMedia[]> {
    return this.uploadPost(files);
  }
};
