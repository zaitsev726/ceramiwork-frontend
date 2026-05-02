/**
 * Запрос на создание или обновление этапа проекта
 */
export interface UpsertConstructionProgressEntryRequest {
  /**
   * Название этапа
   */
  title?: string;

  /**
   * Плановая дата завершения этапа
   */
  completionDate?: string;

  /**
   * Идентификатор файла картинки этапа
   */
  imageId?: string;

  /**
   * Флаг завершенности этапа
   */
  completed?: boolean;
}