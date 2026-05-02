import {
  ProjectInvestmentCharacteristicsResponse
} from '@/clients/projects/investment/characteristic/dto/response/ProjectInvestmentCharacteristicsResponse';
import { ProjectPreview } from '@/clients/projects/root/dto/response/ProjectPreview';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

/**
 * Полный ответ данных о проекте
 */
export interface ProjectViewResponse {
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
   * Может быть null в случае, если у проекта не указано краткое описание
   */
  shortDescription?: string;

  /**
   * Описание проекта.
   * Может быть null в случае, если у проекта не указано полное описание
   */
  description?: string;

  /**
   * Инвестиционные характеристики проекта.
   * Может быть null в случае, если у проекта не указаны инвестиционные характеристики
   */
  investmentCharacteristics?: ProjectInvestmentCharacteristicsResponse;

  /**
   * Информация о родительском проекте.
   * Может быть null в случае, если проект является родительским для других проектов
   */
  parentProject?: ProjectPreview;

  /**
   * Автор проекта
   */
  authorAuthUserId: string;

  /**
   * Флаг публикации проекта
   */
  published: boolean;
}

