import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

/**
 * Запрос на создание проекта
 */
export interface CreateProjectRequest {
  /**
   * Имя проекта
   */
  title: string;

  /**
   * Тип проекта
   */
  type: ProjectType;

  /**
   * Идентификатор родительского проекта.
   * Может быть null в случае, если проект является родительским для других проектов
   */
  parentProjectId?: string;
}

