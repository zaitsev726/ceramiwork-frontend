import { MoneyTransferStatus } from './MoneyTransferStatus';

/**
 * Ответ с данными о денежном переводе
 */
export interface MoneyTransferResponse {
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
}