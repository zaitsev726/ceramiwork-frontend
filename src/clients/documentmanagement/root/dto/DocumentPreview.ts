import { ParticipantData } from './data/ParticipantData';
import { FileNameData } from '../../../filemanagement/dto/FileNameData';

/**
 * Информация о документе в системе
 */
export interface DocumentPreview {
  /**
   * Файловый идентификатор документа
   * Файловый идентификатор документа необходим для получения содержимого документа
   */
  fileId: string;

  /**
   * Идентификатор владельца документа
   */
  ownerAuthUserId: string;

  /**
   * Публичный идентификатор документа. Обозначает порядковый номер документа в системе
   */
  publicId: number;

  /**
   * Информация об имени файла
   */
  fileNameData: FileNameData;

  /**
   * Информация об участниках документа
   */
  participants: ParticipantData[];

  /**
   * Дата и время генерации файла документа
   */
  timeGenerated: string;

  /**
   * Количество приложений в файле документа
   */
  documentFileAnnexesCount: number;
}
