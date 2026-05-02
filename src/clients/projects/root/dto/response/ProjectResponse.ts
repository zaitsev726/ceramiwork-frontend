import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

/**
 * Полные ответ данных о проекте
 */
export interface ProjectResponse {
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
   * Описание проекта.
   * Может быть null, если у проекта не указано полное описание
   */
  description?: string;

  /**
   * Идентификатор родительского проекта.
   * Может быть null в случае, если проект является родительским для других проектов
   */
  parentProjectId?: string;

  /**
   * Автор проекта
   */
  authorAuthUserId: string;

  /**
   * Флаг публикации проекта
   */
  published: boolean;
}
