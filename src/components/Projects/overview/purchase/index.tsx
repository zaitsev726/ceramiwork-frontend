import React, {FC, useState} from "react";
import {ProjectSharePurchasesStatistics} from "./statistics/ProjectSharePurchasesStatistics";
import {ActiveButton} from "../../../common/Buttons/styles";
import {InvestmentBlock, InvestHeader} from "../investmetrics/styles";
import {Title} from "../roadmap/styles";
import {useGetSharesStatisticsQuery, useCreateShareMutation} from "../../../../store/projects/shares/api";
import {useGetInvestmentCharacteristicsQuery} from "../../../../store/projects/investmentscharacteristics/api";
import {QueryMerger} from "../../../common/DataQuery/QueryMerger";
import {IInvestmentSharesStatistic} from "../../../../store/projects/shares/types";
import {IInvestmentCharacteristics} from "../../../../store/projects/investmentscharacteristics/types";
import {SharePurchaseComponent, SharePurchaseFormData} from "./purchase/PurchaseForm";
import { Dialog } from "primereact/dialog";
import {InvestmentDocumentTemplateType} from "../../../../store/projects/shares/files/types";
import {StyledDialog} from "./styles";

export const SharesPurchase: FC<{
    projectId: string
}> = ({ projectId }) => {
    return (
        <InvestmentBlock>
            <InvestHeader>
                <Title>Покупка долей</Title>
            </InvestHeader>

            <ProjectSharePurchasesStatistics projectId={projectId} />
            <PurchaseButton projectId={projectId}/>
        </InvestmentBlock>
    )
}

const PurchaseButton: FC<{
    projectId: string
}> = ({ projectId }) => {
    const statsQuery = useGetSharesStatisticsQuery({projectId: projectId});
    const investmentCharacteristicsQuery = useGetInvestmentCharacteristicsQuery(projectId);
    return <QueryMerger queries={[statsQuery, investmentCharacteristicsQuery]}>
        {([stats, investmentCharacteristics]) => (
            <PurchaseButtonContent
                projectId={projectId}
                statistics={stats}
                investmentCharacteristics={investmentCharacteristics}
            />
        )}
    </QueryMerger>
}

const PurchaseButtonContent: FC<{
    projectId: string,
    statistics: IInvestmentSharesStatistic,
    investmentCharacteristics: IInvestmentCharacteristics
}> = ({ projectId, statistics, investmentCharacteristics }) => {
    const [visible, setVisible] = useState<boolean>(false);
    const [createShare, { isLoading }] = useCreateShareMutation();


    const availableSharesPrice = investmentCharacteristics.totalPrice
        - statistics.purchaseInvestmentSharesAmount
        - statistics.reservedInvestmentSharesAmount;

    const canPurchase = availableSharesPrice > 0;
    const buttonText = canPurchase ? "Участвовать" : "Участие невозможно";

    const onShowModal = () => {
        if (canPurchase) {
            setVisible(true);
        }
    };

    const onHideModal = () => {
        setVisible(false);
    };

    const onSubmit = async (data: SharePurchaseFormData) => {
        try {
            await createShare({
                projectId: projectId,
                amount: data.amount,
                participationType: data.buyerType,
                templateType: InvestmentDocumentTemplateType.LOAN_AGREEMENT
            }).unwrap();

            // Закрываем модальное окно
            onHideModal();
        } catch (error) {
            // Обрабатываем ошибку
            console.error('Ошибка создания доли:', error);
        }
    };

    return (
        <>
            <ActiveButton
                active={canPurchase}
                onClick={onShowModal}
            >
                {buttonText}
            </ActiveButton>

            <StyledDialog
                visible={visible}
                onHide={onHideModal}
                header="Покупка доли"
                draggable={false}
                resizable={false}
                style={{ width: '1256px' }}
            >
                <SharePurchaseComponent projectId={projectId} onSubmit={onSubmit}></SharePurchaseComponent>
            </StyledDialog>
        </>
    )
}