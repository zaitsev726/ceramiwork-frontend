import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import "react-pdf/dist/esm/Page/TextLayer.css";

// Настройка worker для react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

interface PDFViewerProps {
    fileContent: string; // Только base64 строка
    className?: string;
}

export const PdfContent: React.FC<PDFViewerProps> = ({ fileContent, className = '' }) => {
    const [numPages, setNumPages] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);
    const [documentLoaded, setDocumentLoaded] = useState<boolean>(false);
    const [renderKey, setRenderKey] = useState<number>(0);
    const documentRef = useRef<string>('');
    const hasLoadedRef = useRef<boolean>(false);
    const isLoadingRef = useRef<boolean>(false);

    // Проверка на пустой файл
    if (!fileContent || fileContent.length === 0) {
        return (
            <div className={`flex items-center justify-center h-full ${className}`}>
                <div className="text-center text-gray-500">
                    <p className="text-sm">PDF файл пустой или не загружен</p>
                </div>
            </div>
        );
    }

    // Создаем Data URL для PDF
    const pdfDataUrl = fileContent.startsWith('data:application/pdf;base64,')
        ? fileContent
        : `data:application/pdf;base64,${fileContent}`;

    // Сброс состояния при смене файла
    useEffect(() => {
        if (documentRef.current !== fileContent) {
            documentRef.current = fileContent;
            hasLoadedRef.current = false;
            isLoadingRef.current = false;
            setNumPages(0);
            setError(null);
            setDocumentLoaded(false);
            setRenderKey(prev => prev + 1);
        }
    }, [fileContent]);

    const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
        if (!hasLoadedRef.current && !isLoadingRef.current) {
            isLoadingRef.current = true;
            hasLoadedRef.current = true;

            // Небольшая задержка для предотвращения дублирования
            setTimeout(() => {
                setNumPages(numPages);
                setError(null);
                setDocumentLoaded(true);
                isLoadingRef.current = false;
            }, 100);
        }
    }, []);

    const onDocumentLoadError = useCallback((error: Error) => {
        console.error('PDF load error:', error);
        console.log('PDF base64 length:', fileContent?.length);

        if (error.message.includes('Invalid PDF structure')) {
            setError('Неверный формат PDF файла. Проверьте, что файл не поврежден.');
        } else {
            setError(`Ошибка загрузки PDF: ${error.message}`);
        }
        setDocumentLoaded(false);
        hasLoadedRef.current = false;
    }, [fileContent]);

    const onPageLoadError = useCallback((error: Error) => {
        console.error('Page load error:', error);
    }, []);

    // Рендер страниц только после полной загрузки документа
    const renderPages = () => {
        if (!documentLoaded || numPages === 0) {
            return null;
        }

        return Array.from({ length: numPages }, (_, index) => (
            <div key={`page_${index + 1}_${fileContent.substring(0, 20)}`} className="mb-4 shadow-lg">
                <Page
                    pageNumber={index + 1}
                    scale={1.5}
                    onLoadError={onPageLoadError}
                    renderAnnotationLayer={false}
                    loading={
                        <div className="flex items-center justify-center h-32 bg-white border">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400"></div>
                        </div>
                    }
                />
            </div>
        ));
    };

    return (
        <div className={`overflow-auto h-full w-full ${className}`}>
            {error ? (
                <div className="flex items-center justify-center h-full">
                    <div className="text-center text-red-600">
                        <p className="text-sm">{error}</p>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center bg-gray-100 py-4">
                    <Document
                        key={`pdf-${renderKey}-${fileContent.substring(0, 20)}`}
                        file={pdfDataUrl}
                        onLoadSuccess={onDocumentLoadSuccess}
                        onLoadError={onDocumentLoadError}
                        loading={
                            <div className="flex items-center justify-center h-64">
                                <div className="text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto mb-2"></div>
                                    <p className="text-gray-600 text-sm">Загрузка PDF...</p>
                                </div>
                            </div>
                        }
                    >
                        {renderPages()}
                    </Document>
                </div>
            )}
        </div>
    );
};