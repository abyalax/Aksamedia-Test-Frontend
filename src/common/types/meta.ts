interface Pagination {
  page?: number;
  per_page?: number;
}
interface Sorting<E> {
  sort_by?: keyof E | undefined;
  sort_order?: 'ASC' | 'DESC';
}
interface GlobalFilter {
  search?: string;
}

export interface MetaRequest<E> extends Pagination, Sorting<E>, GlobalFilter {}

export interface MetaResponse {
  total: number;
  page: number;
  per_page: number;
  current_page: number;
  total_count: number;
  total_pages: number;
  from: number;
  to: number;
  links: {
    first: string;
    last: string;
    next: string | null;
    prev: string | null;
  };
}
