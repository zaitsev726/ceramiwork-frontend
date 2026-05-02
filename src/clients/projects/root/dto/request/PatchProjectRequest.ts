/**
 * Запрос на обновление данных проекта
 * Null поля игнорируются и не обновляют соответствующие поля проекта
 */
export interface PatchProjectRequest {
  /**
   * Имя проекта
   */
  title?: string;

  /**
   * Краткое описание проекта
   */
  shortDescription?: string;

  /**
   * Описание проекта
   */
  description?: string;

  /**
   * Флаг, указывающий опубликован ли проект
   */
  published?: boolean;
}

