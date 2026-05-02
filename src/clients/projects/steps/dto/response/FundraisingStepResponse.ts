import { ProjectStepResponse } from './ProjectStepResponse';
import { ProjectStepType } from '../data/ProjectStepType';
import { FundraisingStepStatus } from '../data/FundraisingStepStatus';
import { Monetary } from '../Monetary';

/**
 * Данные о этапе 'Сбор средств' проекта
 */
export interface FundraisingStepResponse extends ProjectStepResponse {
  /** Тип этапа (всегда FUNDRAISING) */
  type: ProjectStepType.FUNDRAISING;
  
  /** Количество средств, которое необходимо собрать */
  amount: Monetary;
  
  /** Статус этапа */
  status: FundraisingStepStatus;
}