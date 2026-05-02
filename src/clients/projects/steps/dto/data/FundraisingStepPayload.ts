import { ProjectStepType } from './ProjectStepType';
import { ProjectTypifiedStepPayload } from './ProjectTypifiedStepPayload';

/**
 * Payload для создания этапа 'Сбор средств'
 */
export interface FundraisingStepPayload extends ProjectTypifiedStepPayload {
  /** Тип этапа (всегда FUNDRAISING) */
  type: ProjectStepType.FUNDRAISING;
  
  /** Количество средств, которое необходимо собрать */
  amount: number;
}