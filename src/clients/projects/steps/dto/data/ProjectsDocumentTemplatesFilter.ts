import { PageRequest } from '@/clients/common/types';
import { ProjectStepType } from './ProjectStepType';
import { DocumentType } from './DocumentType';
import { ParticipationType } from './ParticipationType';

/**
 * Фильтр для получения шаблонов документов инвестиционного проекта
 */
export interface ProjectsDocumentTemplatesFilter extends PageRequest {
  /** Идентификатор проекта */
  projectId?: string;
  
  /** Идентификатор этапа проекта */
  stepId?: string;
  
  /** Тип этапа проекта */
  projectStepType?: ProjectStepType;
  
  /** Тип участия */
  participationType?: ParticipationType;
  
  /** Тип документа */
  documentType?: DocumentType;
}