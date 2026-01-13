export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[] | Record<string, string[]>;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export const successResponse = <T>(
  data?: T,
  message: string = 'Success',
  pagination?: any
): ApiResponse<T> => ({
  success: true,
  message,
  ...(data !== undefined && { data }),
  ...(pagination && { pagination }),
});

export const errorResponse = (
  message: string = 'Error',
  errors?: string[] | Record<string, string[]>
): ApiResponse => ({
  success: false,
  message,
  ...(errors && { errors }),
});
