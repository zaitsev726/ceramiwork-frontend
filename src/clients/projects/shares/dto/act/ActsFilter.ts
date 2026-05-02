import { PageRequest } from '@/clients/common/types';

/**
 * Фильтр для поиска актов приема-передачи
 */
export interface ActsFilter extends PageRequest {
  /** Идентификаторы траншей */
  tranchesIds?: string[];
}
