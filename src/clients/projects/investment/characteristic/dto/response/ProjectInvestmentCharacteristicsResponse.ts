/**
 * Инвестиционные характеристики проекта
 */
export interface ProjectInvestmentCharacteristicsResponse {
  /**
   * Идентификатор проекта
   */
  projectId: string;

  /**
   * Общая стоимость проекта
   */
  totalPrice: number;

  /**
   * Цена после продажи
   */
  priceAfterSelling: number;

  /**
   * Период инвестирования.
   * Может быть null
   */
  investmentPeriod?: string;

  /**
   * Ежемесячная доходность.
   * Может быть null
   */
  monthlyIncome?: number;

  /**
   * Годовая доходность.
   * Может быть null
   */
  annualProfit?: string;
}

