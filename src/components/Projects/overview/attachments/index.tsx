import React, { FC, useState } from 'react';
import { useFindAllAttachmentsQuery } from '../../../../clients/projects/attachments/projectAttachmentsApi';
import { QueryHandler } from '../../../common/DataQuery';
import { useWrappedRTKQuery } from '../../../../utils/rtk/WrappedQueryResult';
import { FileInfoPreview } from '../../../../clients/filemanagement/dto/FileInfoPreview';
import { InvestHeader, InvestmentBlock } from '../investmetrics/styles';
import { Title } from '../roadmap/styles';
import { Dialog } from 'primereact/dialog';
import { FileByIdViewer } from '../../../common/File/FileByIdViewer';

export const ProjectAttachmentsBlock: FC<{projectId: string}> = ({projectId}) => {
  const filesQuery = useWrappedRTKQuery(
    useFindAllAttachmentsQuery({projectId})
  ).flatMap(it => it.data)
    .map(it => it.fileInfo);

  return <QueryHandler {...filesQuery}>
    {files => <ProjectAttachmentsBlockContent attachments={files} />}
  </QueryHandler>
}

const ProjectAttachmentsBlockContent: FC<{attachments: FileInfoPreview[]}> = ({attachments}) => {
  return (
    <InvestmentBlock>
      <InvestHeader>
        <Title>Приложенные документы</Title>
      </InvestHeader>
      <div className="space-y-2">
        {attachments.map(it => <ProjectAttachmentBlock key = {it.id} file={it}/>)}
      </div>
    </InvestmentBlock>
  )
}

const ProjectAttachmentBlock: FC<{file: FileInfoPreview}> = ({file}) => {
  const [isShowAttachment, setShowAttachment] = useState(false);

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
            fileId={file.id}
            fileName={file.filenameData?.name}
          />
        }
      </Dialog>
      <div
        className="group p-3 m-2 rounded-xl border border-gray-100 bg-white hover:border-emerald-200 hover:shadow-1 cursor-pointer transition-all duration-200 hover:shadow-sm"
        onClick={() => setShowAttachment(true)}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3">
              <h3 className="text-sm font-medium text-gray-800 truncate group-hover:text-emerald-700 transition-colors duration-200">
                {file.filenameData?.name}
              </h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium border bg-gray-50 p-1 text-gray-600 border-gray-200`}>
                .{file.filenameData?.extension}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1 group-hover:text-emerald-600 transition-colors duration-200">
              Нажмите для просмотра
            </p>
          </div>
        </div>
      </div>
    </>
  )
}