/**
 * Статус денежного перевода по инвестиционной доле
 */
export enum MoneyTransferStatus {
  /** Новый перевод, деньги ещё не отправлены */
  NEW = 'NEW',
  
  /** Деньги отправлены, ожидается подтверждение получения */
  MONEY_WAS_SENT = 'MONEY_WAS_SENT',
  
  /** Деньги получены */
  MONEY_WAS_RECEIVED = 'MONEY_WAS_RECEIVED'
}