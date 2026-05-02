import { FileNameData } from './FileNameData';

/**
 * Ответ при запросе файла
 */
export interface FileInfoPreview {
  /**
   * Идентификатор файла
   */
  id: string;

  /**
   * Наименование и расширение файла.
   * Может принимать значение null, только в том случае, если файл является картинкой.
   * Причина - название и расширение картинки не нужно отображать на клиенте.
   */
  filenameData?: FileNameData;
}
