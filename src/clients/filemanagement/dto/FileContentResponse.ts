/**
 * Ответ при запросе файла
 */
export interface FileContentResponse {
  /**
   * Содержимое файла в виде массива байт
   */
  data: number[];
  /**
   * MIME-тип файла
   */
  mimeType: string;
}