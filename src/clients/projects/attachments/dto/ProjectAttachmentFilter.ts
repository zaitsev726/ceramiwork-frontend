import { PageRequest } from '../../../common/types';

/**
 * Фильтр для вложений проекта
 */
export interface ProjectAttachmentFilter extends PageRequest {
  /**
   * Идентификатор проекта
   */
  projectId?: string;
}

