import { FileInfoPreview } from '../FileInfoPreview';
import { ProjectStepType } from '../data/ProjectStepType';
import { DocumentType } from '../data/DocumentType';
import { ParticipationType } from '../data/ParticipationType';

/**
 * Дополненные данные предварительного просмотра шаблона документа инвестиционного проекта
 */
export interface ProjectDocumentTemplateViewPreview {
  /** Данные файла шаблона */
  fileInfo: FileInfoPreview;

  /**
   * Идентификатор шаблона проекта
   * Входит в альтернативный ключ шаблона проекта
   */
  projectId?: string;

  /**
   * Идентификатор этапа реализации проекта
   * Входит в альтернативный ключ шаблона проекта
   */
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