import {ActStatus} from './ActStatus';

/**
 * Данные для предпросмотра акта
 */
export interface ActPreview {
  /** Идентификатор файла акта */
  fileId: string;

  /** Статус акта */
  status: ActStatus;

  /** Идентификатор транша */
  trancheId: string;
}
