import { ProjectStepType } from '../data/ProjectStepType';
import { DocumentType } from '../data/DocumentType';
import { ParticipationType } from '../data/ParticipationType';

/**
 * Данные предварительного просмотра шаблона документа инвестиционного проекта
 */
export interface ProjectDocumentTemplatePreview {
  /** Идентификатор файла шаблона */
  fileId: string;

  /** Идентификатор шаблона проекта */
  projectId?: string;

  /** Идентификатор этапа реализации проекта */
  stepId?: string;

  /**
   * Идентификатор транша этапа реализации проекта
   * Входит в альтернативный ключ шаблона проекта
   */
  trancheId?: string;

  /** Тип документа */
  documentType: DocumentType;

  /** Тип этапа проекта */
  stepType: ProjectStepType;

  /** Тип участника */
  participationType: ParticipationType;
}