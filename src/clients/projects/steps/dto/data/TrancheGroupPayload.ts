import { ProjectStepType } from './ProjectStepType';
import { ProjectTypifiedStepPayload } from './ProjectTypifiedStepPayload';

/**
 * Payload для создания этапа 'Группа траншей'
 */
export interface TrancheGroupPayload extends ProjectTypifiedStepPayload {
  /** Тип этапа (всегда TRANCHE_GROUP) */
  type: ProjectStepType.TRANCHE_GROUP;
}