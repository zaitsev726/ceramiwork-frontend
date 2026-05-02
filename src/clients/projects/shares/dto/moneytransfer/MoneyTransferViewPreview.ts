import { DocumentViewPreview } from '@/clients/documentmanagement/root/dto/DocumentViewPreview';
import { MoneyTransferStatus } from './MoneyTransferStatus';

/**
 * Предпросмотр денежного перевода
 */
export interface MoneyTransferViewPreview {
  /** Идентификатор денежного перевода */
  id: string;

  /** Идентификатор инвестиционной доли, с которой связан перевод */
  investmentShareId: string;

  /**
   * Идентификатор транша, в рамках которого совершается перевод
   * Может быть null, если перевод не привязан к конкретному траншу
   */
  trancheId?: string;

  /** Сумма денежного перевода */
  amount: number;

  /** Статус денежного перевода */
  status: MoneyTransferStatus;

  /**
   * Счет денежного перевода
   * Пока что всегда null
   */
  bill?: DocumentViewPreview;
}
