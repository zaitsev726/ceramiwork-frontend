import { MoneyTransferStatus } from './MoneyTransferStatus';

/**
 * Запрос на обновление данных денежного перевода по инвестиционной доле
 * Null поля игнорируются и не обновляют соответствующие поля этапа
 */
export interface PatchMoneyTransferRequest {
  /** Статус денежного перевода */
  status?: MoneyTransferStatus;
}