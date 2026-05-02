import React, { FC } from 'react';
import { isImageExtension } from '../../../utils/fileUtils';
import FileViewer from 'react-file-viewer';
import XLSXViewer from './extensions/XlsxFileViewer';

export interface FileByPathContentProps {
  path: string;
  contentType: string;
  fileName?: string;
  className?: string;
}

export const FileByPathContent: FC<FileByPathContentProps> = ({
  path,
  contentType,
  fileName,
  className = ''
}) => {
  return isImageExtension(contentType) ? (
    <img src={path} alt='' className={className} />
  ) : ['xlsx', 'xls'].includes(contentType) ? (
    <XLSXViewer filePath={path}/>
  ) : (
    <div>
      <FileViewer fileType={contentType} filePath={path} className={className} />
    </div>
  );
};