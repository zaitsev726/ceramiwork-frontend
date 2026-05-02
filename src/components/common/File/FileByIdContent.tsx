import React, { FC } from 'react';
import { useGetFileContentQuery } from '../../../clients/filemanagement/filesApi';
import { QueryHandler } from '../DataQuery';
import { FileByPathContent } from './FileByPathContent';
import { createFileUrl, getFileExtensionFromMimeType } from '../../../utils/fileUtils';

export const FileByIdContent: FC<{
  fileId: string;
  className?: string;
}> = ({ fileId, className = '' }) => {
  const fileResponse = useGetFileContentQuery(fileId);

  return (
    <QueryHandler {...fileResponse} onRetry={fileResponse.refetch}>
      {fileContent => {
        const fileUrl = createFileUrl(fileContent);
        const fileType = getFileExtensionFromMimeType(fileContent.mimeType);

        return <FileByPathContent path={fileUrl} contentType={fileType} className={className} />;
      }}
    </QueryHandler>
  );
};