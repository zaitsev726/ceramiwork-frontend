/**
 * Данные этапа проекта
 */
export interface ConstructionProgressEntryResponse {
  /**
   * Идентификатор этапа проекта
   */
  id: string;

  /**
   * Идентификатор проекта
   */
  projectId: string;

  /**
   * Название этапа
   */
  title: string;

  /**
   * Плановая дата завершения этапа
   */
  completionDate: string;

  /**
   * Идентификатор файла картинки этапа
   */
  imageId: string | null;

  /**
   * Флаг завершенности этапа
   */
  completed: boolean;
}