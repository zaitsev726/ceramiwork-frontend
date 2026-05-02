import { ProjectStepType } from './ProjectStepType';

/**
 * Базовый payload для создания типизированного этапа проекта
 */
export interface ProjectTypifiedStepPayload {
  /** Тип этапа проекта */
  type: ProjectStepType;
}