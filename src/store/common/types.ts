/**
 * @deprecated
 */
export interface PageResponse<T> {
    /**
     * Содержимое страницы (коллекция элементов)
     */
    data: T[];

    /**
     * Общее количество элементов
     */
    totalElements: number;

    /**
     * Общее количество страниц
     */
    totalPages: number;

    /**
     * Размер страницы
     */
    pageSize: number;

    /**
     * Номер текущей страницы
     */
    pageNum: number;
}

/**
 * @deprecated
 */
export interface CollectionResponse<T> {
    /**
     * Содержимое списка (коллекция элементов)
     */
    data: T[];
}