export interface PageRequest {
  /**
   * Номер страницы
   */
  pageNum?: number;

  /**
   * Размер страницы
   */
  pageSize?: number;
}

export interface PageResponse<T> {
  data: T[];
  totalElements: number;
  totalPages: number;
  pageSize: number;
  pageNum: number;
}

export interface CollectionResponse<T> {
  data: T[];
}

