import {IDocumentPreview} from "../../documents/types";
import {InvestmentDocumentTemplateType, InvestmentParticipationType} from "./files/types";

export interface IInvestmentSharesStatistic {
    reservedInvestmentSharesAmount: number;
    purchaseInvestmentSharesAmount: number;
}

export interface ICreateInvestmentShareRequest {
    projectId: string;
    amount: number;
    participationType: InvestmentParticipationType;
    templateType: InvestmentDocumentTemplateType;
}

export interface IProjectShareFilter {
    projectId?: string;
    participantId?: string;
}

export interface IInvestmentShare {
    id: string;
    publicId: number;
    amountOfShare: number;
    status: InvestmentShareStatus;
    participantId: string,
    document: IDocumentPreview,
}

export interface IInvestmentSharePreview {
    id: string;
    publicId: number;
    amount: number;
    status: InvestmentShareStatus;
    participantId: string,
    participantDocumentFileId: string
}


export enum InvestmentShareStatus {
    /**
     * Доля создана
     */
    NEW = 'NEW',

    /**
     * Ожидает подписи администратора
     */
    WAITING_FOR_SIGNATURE_BY_ADMIN = 'WAITING_FOR_SIGNATURE_BY_ADMIN',

    /**
     * Ожидает подписи клиента
     */
    WAITING_FOR_SIGNATURE_BY_CUSTOMER = 'WAITING_FOR_SIGNATURE_BY_CUSTOMER',

    /**
     * Доля куплена
     */
    PURCHASED = 'PURCHASED'
}