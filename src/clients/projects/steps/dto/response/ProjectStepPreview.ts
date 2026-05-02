import { ProjectStepType } from '../data/ProjectStepType';

/**
 * Предварительный просмотр этапа проекта
 */
export interface ProjectStepPreview {
  /** Идентификатор этапа проекта */
  id: string;
  
  /** Идентификатор проекта, к которому относится этап */
  projectId: string;
  
  /** Название этапа */
  title: string;
  
  /** Тип этапа */
  type: ProjectStepType;
}