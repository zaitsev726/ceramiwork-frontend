/**
 * Запрос на создание денежного перевода по инвестиционной доле
 */
export interface CreateMoneyTransferRequest {
  /** Идентификатор инвестиционной доли */
  investmentShareId: string;
  
  /** Идентификатор транша (опционально) */
  trancheId?: string;
  
  /** Сумма денежного перевода */
  amount: number;
}