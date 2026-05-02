import React, { FC } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import {
  useDeleteAttachmentMutation,
  useFindAllAttachmentsQuery
} from '@/clients/projects/attachments/projectAttachmentsApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { FileInfoPreview } from '@/clients/filemanagement/dto/FileInfoPreview';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, FileText, ImageIcon, TrashIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';

export const ProjectAttachments: FC<{ projectId: string }> = ({ projectId }) => {
  const filesQuery = useWrappedRTKQuery(useFindAllAttachmentsQuery({ projectId }))
    .flatMap(it => it.data)
    .map(it => it.fileInfo);

  return (
    <QueryHandler {...filesQuery}>
      {files => <ProjectAttachmentsBlockContent attachments={files} />}
    </QueryHandler>
  );
};

const ProjectAttachmentsBlockContent: FC<{ attachments: FileInfoPreview[] }> = ({
  attachments
}) => {
  return (
    <div>
      <h3 className='text-xl font-semibold mb-6'>Прикрепленные файлы</h3>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {attachments.map(file => (
          <AttachmentCard key={file.id} file={file} />
        ))}
      </div>
    </div>
  );
};

export const AttachmentCard: FC<{
  file: FileInfoPreview;
  includeDelete?: boolean;
}> = ({ file, includeDelete = false }) => {
  return (
    <Card className='transition-shadow '>
      <CardContent>
        <div className='flex items-center gap-4'>
          <div className='w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0'>
            {resolveIconByExtension(file.filenameData?.extension)}
          </div>
          <div className='flex-1 min-w-0'>
            <div className='font-medium truncate'>{file.filenameData?.name}</div>
            <div className='text-sm text-muted-foreground'>{file.filenameData?.extension}</div>
          </div>
          <div className='flex-shrink-0'>
            <FilePreviewButton 
              fileId={file.id} 
              fileName={file.filenameData?.name}
            />
          </div>
          {includeDelete && (
            <div className='flex-shrink-0'>
              <DeleteIcon file={file} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const DeleteIcon: FC<{ file: FileInfoPreview }> = ({ file }) => {
  const [deleteAttachment, { isLoading }] = useDeleteAttachmentMutation();

  const deleteAttachmentHandler = async () => {
    try {
      await deleteAttachment(file.id).unwrap();
    } catch (error) {
      console.error('Ошибка при удалении приложения:', error);
    }
  };
  return (
    <Button
      onClick={deleteAttachmentHandler}
      disabled={isLoading}
      variant='destructive'
      className='hover:shadow-md cursor-pointer'>
      <TrashIcon className='h-5 w-5' />
      Удалить
    </Button>
  );
};

const resolveIconByExtension = (extension?: string) => {
  if (extension === 'xlsx') {
    return <BarChart3 className='h-5 w-5' />;
  }

  if (extension === 'pdf' || extension === 'docx') {
    return <FileText className='h-4 w-5' />;
  }

  return <ImageIcon className='h-4 w-5' />;
};
