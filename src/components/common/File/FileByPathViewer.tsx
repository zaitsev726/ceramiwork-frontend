import React, { FC } from 'react';
import { FileByPathContent, FileByPathContentProps } from './FileByPathContent';
import { Button } from '@/components/ui/button';
import { DownloadIcon } from 'lucide-react';

export const FileByPathViewer: FC<FileByPathContentProps> = props => {
  const downloadFile = () => {
    const a = document.createElement('a');
    document.body.appendChild(a);
    a.style = 'display: none';
    a.href = props.path;
    a.download = (props.fileName || props.path.split('/').pop()) + '.' + props.contentType;
    a.click();
    window.URL.revokeObjectURL(props.path);
  };

  return (
    <div>
      <div className='max-h-[80vh] w-full overflow-y-auto'>
        <FileByPathContent {...props} />
      </div>
      <div className='m-2 flex justify-center'>
        <Button size='lg' className='cursor-pointer w-full' onClick={() => {downloadFile();}}>
          <DownloadIcon />
          Скачать файл
        </Button>
      </div>
    </div>
  );
};
