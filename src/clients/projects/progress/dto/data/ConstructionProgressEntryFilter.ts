import { PageRequest } from '@/clients/common/types';

export type ConstructionProgressEntrySortField = 'completionDate';

/**
 * Фильтр для поиска записей о прогрессе строительства
 */
export interface ConstructionProgressEntryFilter extends PageRequest {
  /**
   * Идентификатор проекта
   */
  projectId?: string;

  /**
   * Поле для сортировки
   */
  sortField?: ConstructionProgressEntrySortField;

  /**
   * Направление сортировки
   */
  sortDirection?: 'ASC' | 'DESC';
}