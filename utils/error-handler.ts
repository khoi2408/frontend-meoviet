import { AxiosError } from 'axios';

export interface BackendErrorResponse {
  message?: string | string[];
  error?: string;
  statusCode?: number;
}

export const getErrorMessage = (error: unknown): string => {
  if (!error) return 'Đã xảy ra lỗi không xác định.';

  if (typeof error === 'string') return error;

  if (error instanceof Error) {
    const axiosError = error as AxiosError<BackendErrorResponse>;
    
    if (axiosError.response) {
      const { status, data } = axiosError.response;

      // Extract backend validation messages if possible
      if (data && data.message) {
        if (Array.isArray(data.message)) {
          return data.message.join('\n');
        }
        if (typeof data.message === 'string') {
          return data.message;
        }
      }

      switch (status) {
        case 400:
          return 'Yêu cầu không hợp lệ. Vui lòng kiểm tra lại thông tin.';
        case 401:
          return 'Phiên đăng nhập đã hết hạn hoặc chưa được xác thực.';
        case 403:
          return 'Bạn không có quyền thực hiện hành động này.';
        case 404:
          return 'Không tìm thấy tài nguyên yêu cầu.';
        case 409:
          return 'Thông tin đăng ký đã tồn tại.';
        case 422:
          return 'Dữ liệu không thể xử lý. Vui lòng kiểm tra lại.';
        case 500:
          return 'Lỗi hệ thống. Vui lòng thử lại sau.';
        default:
          return `Đã xảy ra lỗi từ hệ thống (Mã: ${status}).`;
      }
    } else if (axiosError.request) {
      return 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối mạng.';
    }
  }

  return 'Đã xảy ra lỗi kết nối hoặc xử lý.';
};
