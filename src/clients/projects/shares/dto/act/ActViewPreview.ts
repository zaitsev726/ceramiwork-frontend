import { ActStatus } from './ActStatus';
import { DocumentPreview } from '@/clients/documentmanagement/root/dto/DocumentPreview';

/**
 * Данные для предпросмотра акта с документом
 */
export interface ActViewPreview {
  /** Идентификатор транша */
  trancheId: string;

  /** Статус акта */
  status: ActStatus;

  /** Документ акта */
  document: DocumentPreview;
}
