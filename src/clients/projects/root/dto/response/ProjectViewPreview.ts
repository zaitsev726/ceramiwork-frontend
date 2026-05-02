import {
  ProjectInvestmentCharacteristicsResponse
} from '@/clients/projects/investment/characteristic/dto/response/ProjectInvestmentCharacteristicsResponse';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

/**
 * Превью данных о проекте
 */
export interface ProjectViewPreview {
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
   * Инвестиционные характеристики проекта.
   * Может быть null в случае, если у проекта не указаны инвестиционные характеристики
   */
  investmentCharacteristics?: ProjectInvestmentCharacteristicsResponse;

  /**
   * Идентификатор главной картинки проекта.
   * Может быть null в случае, если у проекта не указана главная картинка
   */
  mainImageId?: string;

  /**
   * Флаг публикации проекта
   */
  published: boolean;
}