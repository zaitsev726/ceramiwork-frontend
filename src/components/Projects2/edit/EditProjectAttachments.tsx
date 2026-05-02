import React, { FC } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import {
  useFindAllAttachmentsQuery,
  useUploadAttachmentMutation
} from '@/clients/projects/attachments/projectAttachmentsApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { FileInfoPreview } from '@/clients/filemanagement/dto/FileInfoPreview';
import { useUploadFileMutation } from '@/clients/filemanagement/filesApi';
import { CardContent } from '@/components/ui/card';
import { Dropzone, DropzoneContent, DropzoneEmptyState } from '@/components/ui/shadcn-io/dropzone';
import { AttachmentCard } from '@/components/Projects2/overview/common/ProjectAttachments';

export const EditProjectAttachments: FC<{
  projectId: string;
}> = ({ projectId }) => {
  const filesQuery = useWrappedRTKQuery(useFindAllAttachmentsQuery({ projectId }))
    .flatMap(it => it.data)
    .map(it => it.fileInfo);

  return (
    <QueryHandler {...filesQuery}>
      {files => <ProjectAttachmentsEditContent projectId={projectId} attachments={files} />}
    </QueryHandler>
  );
};

export const ProjectAttachmentsEditContent: FC<{
  projectId: string;
  attachments: FileInfoPreview[];
}> = ({ projectId, attachments }) => {
  return (
    <CardContent className='space-y-6 pt-6'>
      <div className='flex flex-col gap-4'>
        {attachments.map(file => (
          <AttachmentCard key={file.id} file={file} includeDelete={true} />
        ))}
      </div>
      <AddProjectAttachment projectId={projectId} />
    </CardContent>
  );
};

const AddProjectAttachment: FC<{ projectId: string }> = ({ projectId }) => {
  const [uploadFile, { isLoading: isFileUploadLoading }] = useUploadFileMutation();
  const [attachFile, { isLoading: isAttachFileLoading }] = useUploadAttachmentMutation();

  const handleDrop = async (files: File[]) => {
    const file = files[0];
    if (!file || isFileUploadLoading || isAttachFileLoading) return;

    try {
      const fileInfo = await uploadFile(file).unwrap();

      const attachmentRequest = { projectId: projectId, request: { fileId: fileInfo.id } };
      await attachFile(attachmentRequest).unwrap();
    } catch (error) {
      console.error('Ошибка при загрузке файла:', error);
    }
  };

  return (
    <Dropzone
      onDrop={handleDrop}
      maxSize={1024 * 1024 * 50}
      onError={console.error}
      disabled={isFileUploadLoading || isAttachFileLoading}>
      <DropzoneEmptyState />
      <DropzoneContent />
    </Dropzone>
  );
};
