import { PageRequest } from '@/clients/common/types';

/**
 * Фильтр для инвестиционных долей
 */
export interface InvestmentShareFilter extends PageRequest {
  /** Идентификаторы инвестиционных долей */
  ids?: string[];
  
  /** Идентификаторы этапов реализации проектов */
  stepsIds?: string[];

  /** Идентификатор участника инвестиционных долей */
  projectParticipantId?: string;
}