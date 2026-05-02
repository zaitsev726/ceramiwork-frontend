import React, { FC } from 'react';
import { FileByPathViewer } from './FileByPathViewer';
import { useGetFileContentQuery } from '../../../clients/filemanagement/filesApi';
import { createFileUrl, getFileExtensionFromMimeType } from '../../../utils/fileUtils';
import { QueryHandler } from '../DataQuery';

export interface FileByIdViewerProps {
  fileId: string;
  fileName?: string;
}

export const FileByIdViewer: FC<FileByIdViewerProps> = ({ fileId, fileName }) => {
  const fileResponse = useGetFileContentQuery(fileId);

  return (
    <QueryHandler {...fileResponse} onRetry={fileResponse.refetch}>
      {fileContent => {
        const fileUrl = createFileUrl(fileContent);
        const fileType = getFileExtensionFromMimeType(fileContent.mimeType);

        return <FileByPathViewer fileName={fileName} contentType={fileType} path={fileUrl} />;
      }}
    </QueryHandler>
  );
};
