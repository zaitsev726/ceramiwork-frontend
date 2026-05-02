import { PageRequest } from '@/clients/common/types';

/**
 * Фильтр для получения этапов проекта
 */
export interface ProjectStepsFilter extends PageRequest {
  /** Идентификатор проекта */
  projectId?: string;
}