export interface IProjectStepResponse {
    id: string;
    projectId: string;
    title: string;
    completed: boolean,
    completionDate: string,
    imageId: string;
}

export interface IProjectStepsFilter {
    /**
     * Идентификатор проекта
     */
    projectId?: string;
    pageSize?: number;
    pageNum?: number;
}

export interface IUpsertProjectStepRequest {
    /**
     * Название этапа
     */
    title: string;

    /**
     * Плановая дата завершения этапа
     */
    completionDate: string;

    /**
     * Идентификатор файла картинки этапа
     */
    imageId: string;

    /**
     * Флаг завершенности этапа
     */
    completed: boolean;
}