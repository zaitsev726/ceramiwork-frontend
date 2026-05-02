import React, {FC} from "react";
import {useGetSharesStatisticsQuery} from "../../../../../store/projects/shares/api";
import {IInvestmentSharesStatistic} from "../../../../../store/projects/shares/types";
import {InvestProgress, ProgressBar, ProgressEnd, ProgressFill, ProgressStart} from "./styles";
import {Loader} from "../../../../common/Loader";
import {ErrorMessage} from "../../../create/hero/styles";
import {useGetInvestmentCharacteristicsQuery} from "../../../../../store/projects/investmentscharacteristics/api";
import {IInvestmentCharacteristics} from "../../../../../store/projects/investmentscharacteristics/types";
import {QueryMerger} from "../../../../common/DataQuery/QueryMerger";
export const ProjectSharePurchasesStatistics: FC<{ projectId: string }> = ({ projectId }) => {

    const statsQuery = useGetSharesStatisticsQuery({projectId: projectId});
    const investmentCharacteristicsQuery = useGetInvestmentCharacteristicsQuery(projectId);
    return <QueryMerger queries={[statsQuery, investmentCharacteristicsQuery]}>
        {([stats, investmentCharacteristics]) => (
            <ProjectSharePurchasesStatisticsContent
                statistics={stats}
                investmentCharacteristics={investmentCharacteristics}
            />
        )}
    </QueryMerger>

    // return <ProjectSharePurchasesStatisticsContent statistics={statsData} investmentCharacteristics={investmentCharacteristics} />;

}

const ProjectSharePurchasesStatisticsContent: FC<{
    statistics: IInvestmentSharesStatistic,
    investmentCharacteristics: IInvestmentCharacteristics
}> = ({ statistics, investmentCharacteristics }) => {

    const purchasedSharesPrice = statistics.purchaseInvestmentSharesAmount + statistics.reservedInvestmentSharesAmount;
    const totalPrice = investmentCharacteristics.totalPrice;
    const availableSharesPrice = investmentCharacteristics.totalPrice - purchasedSharesPrice;

    return         (
        <InvestProgress>
        <ProgressBar>
            <ProgressStart>Приобретено: {purchasedSharesPrice.toLocaleString()} ₽</ProgressStart>
            <ProgressEnd>Осталось приобрести: {availableSharesPrice.toLocaleString()} ₽</ProgressEnd>
            <ProgressFill percentage={purchasedSharesPrice / totalPrice * 100} />
        </ProgressBar>
    </InvestProgress>
    )
}