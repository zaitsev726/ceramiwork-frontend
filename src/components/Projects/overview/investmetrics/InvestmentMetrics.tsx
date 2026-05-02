import React, { FC } from 'react';
import {Title} from "../roadmap/styles";
import {GridItem, ResponsiveGrid} from "../../../common/Collections/styles";
import {IInvestmentCharacteristics} from "../../../../store/projects/investmentscharacteristics/types";
import {QueryHandler} from "../../../common/DataQuery";
import {useGetInvestmentCharacteristicsQuery} from "../../../../store/projects/investmentscharacteristics/api";
import {InvestHeader, InvestmentBlock, MetricCard, MetricDescription, MetricValue, MetricLabel} from './styles'


export const InvestmentMetrics: FC<{ projectId: string }> = ({ projectId }) => {
    const query = useGetInvestmentCharacteristicsQuery(projectId);

    return (
        <QueryHandler
            {...query}
            onRetry={query.refetch}
            errorComponent={<div>Не удалось загрузить данные проекта</div>}
        >
            {(investMetrics) => (
                <InvestmentMetricsContent metrics={investMetrics}/>
            )}
        </QueryHandler>
    )
}

export const InvestmentMetricsContent: FC<{ metrics: IInvestmentCharacteristics }> = ({ metrics }) => {
    const { totalPrice, priceAfterSelling, investmentPeriod, monthlyIncome, annualProfit } = metrics;

    return (
        <InvestmentBlock>
            <InvestHeader>
                <Title>Инвестиционные характеристики</Title>
            </InvestHeader>

            <ResponsiveGrid>
                <GridItem>
                    <MetricCard>
                        <MetricLabel>Цена</MetricLabel>
                        <MetricValue>{totalPrice.toLocaleString()} ₽</MetricValue>
                        <MetricDescription>Полная стоимость инвестиционного проекта</MetricDescription>
                    </MetricCard>
                </GridItem>

                <GridItem>
                    <MetricCard>
                        <MetricLabel>Период</MetricLabel>
                        <MetricValue>{investmentPeriod}</MetricValue>
                        <MetricDescription>Расчетный срок от начала реализации проекта до продажи</MetricDescription>
                    </MetricCard>
                </GridItem>

                <GridItem>
                    <MetricCard>
                        <MetricLabel>Годовая доходность</MetricLabel>
                        <MetricValue>{annualProfit}</MetricValue>
                        <MetricDescription>Доходность при скорейшей продаже объекта после сдачи</MetricDescription>
                    </MetricCard>
                </GridItem>

                <GridItem>
                    <MetricCard>
                        <MetricLabel>Стоимость сданного объекта</MetricLabel>
                        <MetricValue>{priceAfterSelling.toLocaleString()} ₽</MetricValue>
                        <MetricDescription>Ожидаемая стоимость объекта после сдачи</MetricDescription>
                    </MetricCard>
                </GridItem>

                <GridItem>
                    <MetricCard>
                        <MetricLabel>Прибыль при продаже</MetricLabel>
                        <MetricValue>{(priceAfterSelling - totalPrice).toLocaleString()} ₽</MetricValue>
                        <MetricDescription>Ожидаемая прибыль при скорейшей продаже объекта после сдачи</MetricDescription>
                    </MetricCard>
                </GridItem>
                {monthlyIncome &&
                <GridItem>
                    <MetricCard>
                        <MetricLabel>Ежемесячный доход</MetricLabel>
                        <MetricValue>{monthlyIncome.toLocaleString()} ₽</MetricValue>
                        <MetricDescription>Регулярный пассивный доход от эксплуатации объекта</MetricDescription>
                    </MetricCard>
                </GridItem>
                }
            </ResponsiveGrid>
        </InvestmentBlock>
    );
};