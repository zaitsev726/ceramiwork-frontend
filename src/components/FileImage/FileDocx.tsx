import { FC, useEffect, useState } from 'react';
import axios from 'axios';
import {filesApi} from "../../services/api/filesApi";
import DocViewer, {DocViewerRenderers} from "react-doc-viewer";

interface FileImageProps {
    fileId: string;
    alt?: string;
    className?: string;
    onLoad?: () => void;
    onError?: (error: Error) => void;
}

export const FileDocx: FC<FileImageProps> = ({
    fileId, 
    className = '',
    onLoad,
    onError 
}) => {
    const [docxUrl, setDocxUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchImage = async () => {
            if (!fileId) {
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);

                // First, get the presigned URL
                const presignedUrlResponse = await filesApi.getFileUrl(fileId);
                const {fileUrl} = presignedUrlResponse;

                if (!fileUrl) {
                    throw new Error('No file URL received');
                }

                setDocxUrl(fileUrl);
                onLoad?.();
            } catch (err) {
                const error = err instanceof Error ? err : new Error('Failed to load image');
                setError(error);
                onError?.(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchImage();
    }, [fileId]);

    if (isLoading) {
        return (
            <div className={`file-image file-image--loading ${className}`}>
                <div className="file-image__loader"></div>
            </div>
        );
    }

    if (error || !docxUrl) {
        return (
            <div className={`file-image file-image--error ${className}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                        stroke="#666666" strokeWidth="2"/>
                    <path d="M8 8L16 16" stroke="#666666" strokeWidth="2"/>
                    <path d="M16 8L8 16" stroke="#666666" strokeWidth="2"/>
                </svg>
            </div>
        );
    }

    // return (
    //     <img
    //         src={docxUrl}
    //         alt={alt}
    //         className={`file-image ${className}`}
    //         onError={() => {
    //             setError(new Error('Failed to load image'));
    //             onError?.(new Error('Failed to load image'));
    //         }}
    //     />
    // );
    return (
        <iframe
            src={`https://docs.google.com/gview?url=${docxUrl}&embedded=true`}
            width='100%'
            height='100%'
            frameBorder='0'
        >
            {/*This is an embedded*/}
            {/*<a target='_blank' href='http://office.com'>Microsoft Office</a>*/}
            {/*document, powered by*/}
            {/*<a target='_blank' href='http://office.com/webapps'>Office Online</a>.*/}
        </iframe>
        // <DocViewer
        //     pluginRenderers={DocViewerRenderers}
        //     documents={[{ uri: docxUrl }]}
        //     style={{ height: '600px', width: '100%' }}
        // />
        // <FileViewer fileType={'docx'} filePath={currentFile} />
    )
}; 