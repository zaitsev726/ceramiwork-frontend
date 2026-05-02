import { ProjectStepResponse } from './ProjectStepResponse';
import { ProjectStepType } from '../data/ProjectStepType';
import { TrancheGroupStepStatus } from '../data/TrancheGroupStepStatus';
import { Monetary } from '../Monetary';

/**
 * Данные о 'Траншевом' этапе проекта
 */
export interface TrancheGroupResponse extends ProjectStepResponse {
  /** Тип этапа (всегда TRANCHE_GROUP) */
  type: ProjectStepType.TRANCHE_GROUP;
  
  /** Количество средств, которое необходимо собрать */
  amount: Monetary;
  
  /** Статус этапа */
  status: TrancheGroupStepStatus;
}