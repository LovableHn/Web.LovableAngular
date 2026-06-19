export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  status: string | number;
  code: number;
  data: T;
}

