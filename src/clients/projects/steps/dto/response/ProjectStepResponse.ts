import { ProjectStepType } from '../data/ProjectStepType';

/**
 * Базовый ответ для этапа проекта
 */
export interface ProjectStepResponse {
  /** Идентификатор этапа проекта */
  id: string;
  
  /** Идентификатор проекта, к которому относится этап */
  projectId: string;
  
  /** Название этапа */
  title: string;
  
  /** Тип этапа */
  type: ProjectStepType;
}