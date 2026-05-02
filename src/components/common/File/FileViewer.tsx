import { FC } from 'react';
import { FileByPathViewer } from './FileByPathViewer';
import { getFileExtensionFromMimeType } from '../../../utils/fileUtils';

export interface FileViewerProps {
  file: File;
}

export const FileViewer: FC<FileViewerProps> = ({ file }) => {
  const fileType = getFileExtensionFromMimeType(file.type);

  return (
    <FileByPathViewer
      path={URL.createObjectURL(file)}
      fileName={file.name}
      contentType={fileType}
    />
  );
};
