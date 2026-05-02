export interface ISetupProjectImagesRequest {
    /**
     * Идентификаторы картинок, участвующие в проекте
     * Передается актуальный набор идентификаторов картинок, которые должны быть привязаны к проекту.
     */
    imagesFilesIds: string[];
}

export interface IProjectImagePreview {
    /**
     * Идентификатор проекта
     */
    projectId: string;

    /**
     * Идентификатор файла
     */
    fileId: string;

    /**
     * Флаг основного изображения
     */
    main: boolean;
}

