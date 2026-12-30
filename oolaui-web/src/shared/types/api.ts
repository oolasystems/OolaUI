export interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

export interface ApiCollection<T> {
  data: T[];
  links?: Record<string, string | null>;
  meta?: {
    current_page?: number;
    last_page?: number;
    per_page?: number;
    total?: number;
  };
}

export interface ApiResource<T> {
  data: T;
}

export interface IdentifiedEntity {
  id: number | string;
  created_at?: string;
  updated_at?: string;
}

export interface PaginationParams {
  page?: number;
  perPage?: number;
  search?: string;
}
