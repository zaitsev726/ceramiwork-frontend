import { FileInfoPreview } from '../../../filemanagement/dto/FileInfoPreview';

/**
 * Предпросмотр ответа на загрузку файла во вложение проекта
 */
export interface ProjectAttachmentViewPreview {
  /**
   * Информация о загруженном файле
   */
  fileInfo: FileInfoPreview;
}

