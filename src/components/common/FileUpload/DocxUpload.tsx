import React, { FC, useState } from 'react';
import styled from 'styled-components';
import { FileUpload } from './FileUpload';
import {IFileInfoPreview} from "../../../store/files/types";
import {DocumentViewer} from "../../DocxViewer/DocumentViewer";
import { FileByIdViewer } from '../File/FileByIdViewer';

const UploadContainer = styled.div`
  position: relative;
  width: 100%;
  min-height: 200px;
  border-radius: calc(var(--border-radius) + 8px);
  overflow: hidden;
  box-shadow: 0 6px 12px rgba(0,0,0,0.08);
  background-color: white;
`;

const DocumentPreview = styled.div`
  width: 100%;
  height: 100%;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const DocumentOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: calc(var(--border-radius) + 8px);
  cursor: pointer;

  ${UploadContainer}:hover & {
    opacity: 1;
  }
`;

const ChangeDocumentText = styled.div`
  color: white;
  font-weight: 500;
  margin-bottom: 10px;
  text-align: center;
`;

const ChangeDocumentIcon = styled.div`
  color: white;
  font-size: 24px;
  margin-bottom: 5px;
`;

const DocumentUploadDiv = styled.div`
  border: 2px dashed var(--medium-grey);
  border-radius: var(--border-radius);
  padding: 30px 20px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.3s, background-color 0.3s;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  &:hover {
    border-color: var(--primary-green);
    background-color: rgba(137, 165, 30, 0.05);
  }
`;

const UploadIcon = styled.div`
  font-size: 36px;
  color: var(--primary-green);
  margin-bottom: 10px;
`;

const UploadText = styled.div`
  margin-bottom: 5px;
  font-weight: 500;
`;

const UploadSubtext = styled.div`
  font-size: 14px;
  color: var(--dark-grey);
  opacity: 0.7;
`;

const LoadingSpinner = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-weight: 500;
  z-index: 20;
`;

const ErrorMessage = styled.div`
  color: #e53935;
  font-size: 14px;
  margin-top: 5px;
  text-align: center;
`;

const FileName = styled.div`
  font-size: 14px;
  color: var(--dark-grey);
  margin-top: 10px;
  word-break: break-all;
  text-align: center;
`;

const ViewButton = styled.button`
  background-color: var(--primary-green);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: var(--border-radius);
  cursor: pointer;
  font-weight: 500;
  margin-top: 10px;
  transition: background-color 0.3s;

  &:hover {
    background-color: var(--primary-green-dark);
  }
`;

const DocxModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  padding: 20px;
  border-radius: var(--border-radius);
  width: 80%;
  max-width: 1200px;
  max-height: 90vh;
  overflow: auto;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--dark-grey);
`;

export interface DocxUploadProps {
  filePreview?: IFileInfoPreview;
  onFileChange: (file: File) => void;
  onFilePreviewChange?: (file: IFileInfoPreview) => void;
  onError?: (error: string) => void;
  accept?: string;
  maxSize?: number;
  placeholder?: string;
  subtext?: string;
}

export const DocxUpload: FC<DocxUploadProps> = ({
  filePreview,
  onFileChange,
  onFilePreviewChange,
  onError,
  accept = '.doc,.docx',
  maxSize = 10 * 1024 * 1024, // 10MB default
  placeholder = 'Нажмите или перетащите для загрузки документа',
  subtext = 'Поддерживаемые форматы: DOC, DOCX'
}) => {
  const [localFile, setLocalFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFileChange = (file: File) => {
    console.log("handle file change", file.name)
    setLocalFile(file);
    setError(null);
    onFileChange(file);
  };

  const handleFilePreviewChange = (newFile: IFileInfoPreview) => {
    if (onFilePreviewChange) {
      onFilePreviewChange(newFile);
    }
  };

  const handleError = (error: string) => {
    console.log("handle error", error)
    setError(error);
    if (onError) {
      onError(error);
    }
  };

  // const handleClick = () => {
  //   console.log("handle click")
  //   const input = document.querySelector('input[type="file"]') as HTMLInputElement;
  //   if (input) {
  //     input.click();
  //   }
  // };
  const [triggerClick, setTriggerClick] = useState<(() => void) | null>(null);
  const handleClick = () => {
    if (triggerClick) {
      triggerClick();
    }
  };
  const handleTriggerRegistration = (trigger: () => void) => {
    setTriggerClick(() => trigger);
  };

  return (
    <>
      <UploadContainer onClick={handleClick}>
        <FileUpload
          filePreview={filePreview}
          onFileChange={handleFileChange}
          onFilePreviewChange={handleFilePreviewChange}
          onError={handleError}
          accept={accept}
          maxSize={maxSize}
          onClick={handleTriggerRegistration}
        />
        
        {isUploading && (
          <LoadingSpinner>Загрузка...</LoadingSpinner>
        )}
        
        {localFile ? (
          <>
            <DocumentPreview>
              <FileName>{localFile.name}</FileName>
            </DocumentPreview>
            <DocumentOverlay>
              <ChangeDocumentIcon>🔄</ChangeDocumentIcon>
              <ChangeDocumentText>Изменить документ</ChangeDocumentText>
            </DocumentOverlay>
          </>
        ) : filePreview ? (
          <>
            <DocumentPreview>
              <FileName>{filePreview.filenameData.name}.{filePreview.filenameData.extension}</FileName>
            </DocumentPreview>
            <DocumentOverlay>
              <ChangeDocumentIcon>🔄</ChangeDocumentIcon>
              <ChangeDocumentText>Изменить документ</ChangeDocumentText>
            </DocumentOverlay>
          </>
        ) : (
          <DocumentUploadDiv>
            <UploadIcon>📄</UploadIcon>
            <UploadText>{placeholder}</UploadText>
            <UploadSubtext>{subtext}</UploadSubtext>
          </DocumentUploadDiv>
        )}
        
        {error && <ErrorMessage>{error}</ErrorMessage>}
      </UploadContainer>

      {(localFile || filePreview) && (
        <ViewButton onClick={() => setIsModalOpen(true)}>
          Просмотреть документ
        </ViewButton>
      )}

      {isModalOpen && (
        <DocxModal>
          <ModalContent>
            <CloseButton onClick={() => setIsModalOpen(false)}>×</CloseButton>
            {filePreview && <FileByIdViewer fileId={filePreview.id} />}
          </ModalContent>
        </DocxModal>
      )}
    </>
  );
}; 