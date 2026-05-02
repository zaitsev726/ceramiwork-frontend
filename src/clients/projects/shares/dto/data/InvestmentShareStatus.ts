/**
 * Статус инвестиционной доли
 */
export enum InvestmentShareStatus {
  /** Ожидает подписи администратора */
  WAITING_FOR_SIGNATURE_BY_ADMIN = 'WAITING_FOR_SIGNATURE_BY_ADMIN',
  
  /** Ожидает подписи клиента */
  WAITING_FOR_SIGNATURE_BY_CUSTOMER = 'WAITING_FOR_SIGNATURE_BY_CUSTOMER',
  
  /** Ожидается перевод/переводы средств. После этого статуса доля не может быть удалена */
  AWAITING_MONEY = 'AWAITING_MONEY',
  
  /** Доля в процессе, переводы средств частично или полностью получены */
  IN_PROGRESS = 'IN_PROGRESS',
  
  /** Доля завершена, все переводы средств получены */
  COMPLETED = 'COMPLETED'
}