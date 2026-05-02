import React, { FC, useState, useEffect } from 'react';
import styled from 'styled-components';
import {Loader} from "../common/Loader";
import { useGetFileContentQuery } from '../../clients/filemanagement/filesApi';

export const ImagePlaceholder = styled.div`
    background-color: var(--light-grey);
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
`;

interface FileImageProps {
    fileId: string | null | undefined;
    alt: string;
    className?: string;
}

export const FileImage: FC<FileImageProps> = ({ fileId, alt, className }) => {
    const [objectUrl, setObjectUrl] = useState<string | null>(null);

    // Пропускаем запрос, если нет fileId
    const { data: fileData, isLoading, isError } = useGetFileContentQuery(fileId || '', {
        skip: !fileId,
    });

    // Создаем URL из полученных данных в формате base64
    useEffect(() => {
        if (fileData?.type === 'DATA_URL') {
            // Преобразуем base64 в объектный URL для изображения
            const base64Data = `data:image/png;base64,${fileData.content}`;
            setObjectUrl(base64Data);

            // Для base64 не требуется очистка через revokeObjectURL
            return () => {};
        }
    }, [fileData]);

    if (isLoading) {
        return <Loader className={className}/>;
    }

    if (isError || !objectUrl) {
        return <ImagePlaceholder className={className}>Ошибка загрузки</ImagePlaceholder>;
    }

    return <img src={objectUrl} alt={alt} className={className} />;
};