/**
 * Данные запроса для обновления инвестиционных характеристик проекта
 */
export interface UpsertProjectInvestmentCharacteristicsRequest {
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
   * Месячная доходность.
   * Может быть null
   */
  monthlyIncome?: number;

  /**
   * Годовая доходность.
   * Может быть null
   */
  annualProfit?: string;
}

