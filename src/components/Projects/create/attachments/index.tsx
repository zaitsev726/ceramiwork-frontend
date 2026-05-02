import React, { FC, useRef, useState } from 'react';
import {
  FileUpload, FileUploadHandlerEvent,
} from 'primereact/fileupload';
import { useUploadFileMutation } from '../../../../clients/filemanagement/filesApi';
import {
  useDeleteAttachmentMutation,
  useFindAllAttachmentsQuery,
  useUploadAttachmentMutation
} from '../../../../clients/projects/attachments/projectAttachmentsApi';
import { FileInfoPreview } from '../../../../clients/filemanagement/dto/FileInfoPreview';
import { useWrappedRTKQuery } from '../../../../utils/rtk/WrappedQueryResult';
import { QueryHandler } from '../../../common/DataQuery';
import { FormWrapper } from '../../../common/Form/EditableForm';
import { Dialog } from 'primereact/dialog';
import { FileByIdViewer } from '../../../common/File/FileByIdViewer';
import { RiDeleteBin6Line, RiEyeLine } from 'react-icons/ri';

export const ProjectAttachmentsEdit: FC<{
  projectId: string
}> = ({projectId}) => {
  const filesQuery = useWrappedRTKQuery(
    useFindAllAttachmentsQuery({projectId})
  ).flatMap(it => it.data)
    .map(it => it.fileInfo);

  return <QueryHandler {...filesQuery}>
    {files => <ProjectAttachmentsEditContent projectId={projectId} attachments={files} />}
  </QueryHandler>
}

export const ProjectAttachmentsEditContent: FC<{
  projectId: string,
  attachments: FileInfoPreview[]
}> = ({projectId, attachments}) => {
  return (
    <FormWrapper>
      <h2>Приложения</h2>
      <div className="space-y-3">
        {attachments.map(attachment => <AddedProjectAttachment fileInfo={attachment} />)}
      </div>
      <br className='m-2'/>
      <AddProjectAttachment projectId={projectId} />
    </FormWrapper>
  )
}

const AddedProjectAttachment: FC<{
  fileInfo: FileInfoPreview
}> = ({fileInfo}) => {
  const [deleteAttachment, {isLoading}] = useDeleteAttachmentMutation();
  const [isShowAttachment, setShowAttachment] = useState(false);

  const deleteAttachmentHandler = async () => {
    try {
      await deleteAttachment(fileInfo.id).unwrap();
    } catch (error) {
      console.error('Ошибка при удалении приложения:', error);
    }
  }

  return (
    <>
      <Dialog
        blockScroll={true}
        draggable={false}
        visible={isShowAttachment}

        onHide={() => setShowAttachment(false)}
        header=''
        className='documents-modal documents__modal'>
        {<FileByIdViewer
          fileId={fileInfo.id}
          fileName={fileInfo.filenameData?.name}
        />
        }
      </Dialog>
      <div className="p-3 m-2 rounded-xl border border-gray-200 bg-gray-50/30">
        <div className="flex items-center justify-between">
          {/* File Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3">
              <h3 className="text-sm font-medium text-gray-800 truncate">
                {fileInfo.filenameData?.name}
              </h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium border bg-gray-100 text-gray-600 border-gray-200`}>
                .{fileInfo.filenameData?.extension}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            {/* View Button */}
            <button
              className="flex items-center p-2 mr-2 justify-center w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 transition-all duration-200 hover:scale-110 border cursor-pointer border-emerald-200"
              onClick={() => setShowAttachment(true)}
              title="Посмотреть документ"
            >
              <RiEyeLine size={16} />
            </button>

            {/* Delete Button */}
            <button
              className="flex items-center p-2 ml-2 justify-center w-9 h-9 rounded-lg bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 hover:scale-110 border cursor-pointer border-gray-200 hover:border-red-200"
              onClick={deleteAttachmentHandler}
              disabled={isLoading}
              title="Удалить документ"
            >
              <RiDeleteBin6Line size={16} />
            </button>
          </div>
        </div>
      </div>
    </>

  )
}

const AddProjectAttachment: FC<{ projectId: string }> = ({ projectId }) => {
  const fileUploadRef = useRef<FileUpload>(null);

  const [uploadFile, { isLoading: isFileUploadLoading }] = useUploadFileMutation();
  const [attachFile, { isLoading: isAttachFileLoading }] = useUploadAttachmentMutation();

  const customUploader = async (event: FileUploadHandlerEvent) => {
    const file = event.files[0];
    if (!file || isFileUploadLoading || isAttachFileLoading) return;

    try {
      const fileInfo = await uploadFile(file).unwrap();

      const attachmentRequest = { projectId: projectId, request: { fileId: fileInfo.id } };
      await attachFile(attachmentRequest).unwrap();

    } catch (error) {
      console.error('Ошибка при загрузке файла:', error);
    } finally {
      fileUploadRef.current?.clear()
    }
  };

  return (
    // <button
    //   // onClick={() => fileInputRef.current?.click()}
    //   className="flex items-center space-x-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all duration-200 hover:scale-105 shadow-sm"
    // >
    //   <RiAddLine size={16} />
    //   <span className="text-sm font-medium">Добавить файл</span>
    // </button>
      <div className="card flex justify-content-center">
        <FileUpload
          ref={fileUploadRef}
          mode="basic"
          url="/фтн-гкд"
          name="add_project_attachment"
          customUpload auto
          uploadHandler={customUploader}
          chooseLabel="Прикрепить файл"
          pt={{
            basicButton: { className: 'bg-lime-600 hover:bg-lime-700 text-white font-bold py-2 px-4 rounded ml-2' },
          }}
            />
      </div>
  )
}