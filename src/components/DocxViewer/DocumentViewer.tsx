import React, { FC, useEffect, useState } from 'react';
import mammoth from 'mammoth';
import './DocxViewer.css';
import { ImagePlaceholder } from "../FileImage/FileImage";
import { PdfContent } from './PdfViewer';
import { useGetFileContentQuery, useGetOldFileContentQuery } from '../../clients/filemanagement/filesApi';

interface DocxViewerProps {
    fileId: string;
    fileExtension: string;
    className?: string;
    onLoad?: () => void;
    onError?: (error: Error) => void;
}

export const DocumentViewer: FC<DocxViewerProps> = ({
                                                    fileId,
                                                    fileExtension = 'docx',
                                                    className = '',
                                                    onLoad,
                                                    onError
                                                }) => {
    const { data: fileData, isLoading, isError, error } = useGetOldFileContentQuery(fileId || '', {
        skip: !fileId,
    });

    useEffect(() => {
        if (fileData && onLoad) {
            onLoad();
        }

        if (isError && onError && error instanceof Error) {
            onError(error);
        }
    }, [fileData, isError, error, onLoad, onError]);

    if (isLoading) {
        return (
            <div className={`docx-viewer docx-viewer--loading ${className}`}>
                <div className="docx-viewer__loader"></div>
            </div>
        );
    }

    if (isError || !fileData) {
        return <ImagePlaceholder className={className}>Ошибка загрузки</ImagePlaceholder>;
    }

    return fileExtension === 'docx' ? (
        <DocxContent fileData={fileData} className={className} />
    ) : (
        <PdfContent fileContent={fileData.content} className={className} />
    );
};

const DocxContent: FC<{ fileData: { type: 'DATA_URL', content: string } | null, className?: string }> = ({ fileData, className = '' }) => {
    const [content, setContent] = useState<string>('');

    useEffect(() => {
        const convertDocx = async () => {
            if (!fileData) return;

            try {
                // Конвертируем base64 обратно в ArrayBuffer
                const binaryString = atob(fileData.content);
                const bytes = new Uint8Array(binaryString.length);
                for (let i = 0; i < binaryString.length; i++) {
                    bytes[i] = binaryString.charCodeAt(i);
                }
                const arrayBuffer = bytes.buffer;

                // Конвертирование DOCX в HTML из ArrayBuffer
                const result = await mammoth.convertToHtml({ arrayBuffer });
                setContent(result.value);
            } catch (error) {
                console.error('Ошибка конвертирования DOCX:', error);
            }
        };

        convertDocx();
    }, [fileData]);

    return (
        <div
            className={`docx-viewer ${className}`}
            dangerouslySetInnerHTML={{ __html: content || '' }}
        />
    );
};