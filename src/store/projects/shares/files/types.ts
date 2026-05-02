import {IFileInfoPreview} from "../../../files/types";

/**
 * Запрос на создание или обновление шаблона инвестиционного документа проекта.
 */
export interface UpsertProjectInvestmentDocumentTemplateRequest {
    /**
     * Идентификатор файла.
     */
    fileId: string;

    /**
     * Тип шаблона документа.
     */
    templateType: InvestmentDocumentTemplateType;

    /**
     * Тип участника инвестиционного проекта.
     */
    participationType: InvestmentParticipationType;
}

/**
 * Предварительный просмотр шаблона инвестиционного документа проекта (краткая версия).
 */
export interface ProjectInvestmentDocumentTemplatePreview {
    /**
     * Идентификатор файла.
     */
    fileId: string;

    /**
     * Тип шаблона документа.
     */
    templateType: InvestmentDocumentTemplateType;

    /**
     * Тип участника инвестиционного проекта.
     */
    participationType: InvestmentParticipationType;
}

/**
 * Предварительный просмотр шаблона инвестиционного документа проекта.
 */
export interface ProjectInvestmentDocumentTemplateViewPreview {
    /**
     * Информация о файле.
     */
    fileInfo: IFileInfoPreview;

    /**
     * Тип шаблона документа.
     */
    templateType: InvestmentDocumentTemplateType;

    /**
     * Тип участника инвестиционного проекта.
     */
    participationType: InvestmentParticipationType;
}

/**
 * Тип участника в инвестиционном проекте.
 */
export enum InvestmentParticipationType {
    /**
     * Юридическое лицо.
     */
    LEGAL = 'LEGAL',

    /**
     * Физическое лицо.
     */
    INDIVIDUAL = 'INDIVIDUAL'
}

/**
 * Тип документа инвестиционного проекта.
 */
export enum InvestmentDocumentTemplateType {
    /**
     * Договор займа.
     */
    LOAN_AGREEMENT = 'LOAN_AGREEMENT',

    /**
     * Договор купли-продажи.
     */
    PURCHASE_AGREEMENT = 'PURCHASE_AGREEMENT'
}