import { ProjectTypifiedStepPayload } from '../data/ProjectTypifiedStepPayload';

/**
 * Запрос на создание этапа проекта
 */
export interface CreateProjectStepRequest {
  /** Название этапа */
  title: string;
  
  /** Данные для создания типизированного этапа */
  payload: ProjectTypifiedStepPayload;
}