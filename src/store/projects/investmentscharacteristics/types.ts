export interface IInvestmentCharacteristics {
    totalPrice: number,
    priceAfterSelling: number,
    investmentPeriod: string,
    monthlyIncome?: number | null,
    annualProfit: string
}

export interface IUpsertProjectInvestmentCharacteristicsRequest {
    /**
     * Общая стоимость проекта
     */
    totalPrice: number;

    /**
     * Цена после продажи
     */
    priceAfterSelling: number;

    /**
     * Период инвестирования
     */
    investmentPeriod: string;

    /**
     * Месячная доходность
     */
    monthlyIncome?: number | null;

    /**
     * Годовая доходность
     */
    annualProfit: string;
}