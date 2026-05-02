import { PageRequest } from '@/clients/common/types';

/**
 * Фильтр для поиска этапов покупки земельного участка проектов
 */
export interface LandPlotStepFilter extends PageRequest {
  /** Идентификатор проекта */
  projectId?: string;
}
