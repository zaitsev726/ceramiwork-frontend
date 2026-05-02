import { ProjectStepType } from '../data/ProjectStepType';
import { DocumentType } from '../data/DocumentType';
import { ParticipationType } from '../data/ParticipationType';

/**
 * Данные запроса для создания или обновления шаблона документа инвестиционного проекта
 */
export interface UpsertProjectDocumentTemplateRequest {
  /** Идентификатор файла шаблона */
  fileId: string;

  /** Идентификатор проекта */
  projectId?: string;

  /** Идентификатор шага проекта */
  stepId?: string;

  /** Идентификатор транша проекта */
  trancheId?: string;

  /** Тип этапа проекта */
  stepType: ProjectStepType;

  /** Тип документа */
  documentType: DocumentType;

  /** Тип участника */
  participationType: ParticipationType;
}