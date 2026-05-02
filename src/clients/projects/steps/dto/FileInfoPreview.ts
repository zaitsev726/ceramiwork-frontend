/**
 * Информация о файле
 */
export interface FileNameData {
  /** Имя файла */
  name: string;
  
  /** Расширение файла */
  extension: string;
}

/**
 * Ответ при запросе файла
 */
export interface FileInfoPreview {
  /** Идентификатор файла */
  id: string;
  
  /** 
   * Наименование и расширение файла
   * Может быть null для картинок, так как их название не нужно отображать на клиенте
   */
  filenameData?: FileNameData | null;
}