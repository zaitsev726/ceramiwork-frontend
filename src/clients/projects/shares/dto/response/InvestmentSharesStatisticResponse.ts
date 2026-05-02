/**
 * Статистика созданных долей в этапе 'Сбора средств' реализации проекта
 */
export interface InvestmentSharesStatisticResponse {
  /** 
   * Сумма зарезервированных долей
   * Другими словами, сумма долей находящихся в процессе покупки
   */
  reservedInvestmentSharesAmount: number;
  
  /** 
   * Сумма купленных долей
   * Другими словами, сумма долей, для которых процесс покупки был завершен
   */
  purchaseInvestmentSharesAmount: number;
}