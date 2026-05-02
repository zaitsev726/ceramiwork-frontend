import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

/**
 * Превью данных о проекте
 */
export interface ProjectPreview {
  /**
   * Идентификатор проекта
   */
  id: string;

  /**
   * Имя проекта
   */
  title: string;

  /**
   * Тип проекта
   */
  type: ProjectType;

  /**
   * Краткое описание проекта.
   * Может быть null, если у проекта не указано краткое описание
   */
  shortDescription?: string;

  /**
   * Идентификатор родительского проекта.
   * Может быть null в случае, если проект является родительским для других проектов
   */
  parentProjectId?: string;

  /**
   * Флаг публикации проекта
   */
  published: boolean;
}
