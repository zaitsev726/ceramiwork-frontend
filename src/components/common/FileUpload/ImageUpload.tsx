import React, { FC, useState } from 'react';
import styled from 'styled-components';
import { FileImage } from 'components/FileImage/FileImage';
import { FileUpload } from './FileUpload';
import { FileByIdContent } from '../File/FileByIdContent';

const UploadContainer = styled.div`
  position: relative;
  width: 100%;
  //height: 300px;
  border-radius: calc(var(--border-radius) + 8px);
  overflow: hidden;
  box-shadow: 0 6px 12px rgba(0,0,0,0.08);
`;

const ImagePreview = styled.div`
  width: 100%;
  height: 100%;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ImageOverlay = styled.div`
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

const ChangeImageText = styled.div`
  color: white;
  font-weight: 500;
  margin-bottom: 10px;
  text-align: center;
`;

const ChangeImageIcon = styled.div`
  color: white;
  font-size: 24px;
  margin-bottom: 5px;
`;

const ImageUploadDiv = styled.div`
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

export interface ImageUploadProps {
  fileId?: string;
  onFileChange: (file: File) => void;
  onFileIdChange?: (fileId: string) => void;
  onError?: (error: string) => void;
  accept?: string;
  maxSize?: number;
  placeholder?: string;
  subtext?: string;
}

export const ImageUpload: FC<ImageUploadProps> = ({
  fileId,
  onFileChange,
  onFileIdChange,
  onError,
  accept = 'image/*',
  maxSize = 5 * 1024 * 1024,
  placeholder = 'Нажмите или перетащите для загрузки файла',
  subtext = 'Рекомендуемый размер: 1200 x 800 пикселей'
}) => {
  const [localFileUrl, setLocalFileUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (file: File) => {
    setLocalFileUrl(URL.createObjectURL(file));
    setError(null);
    onFileChange(file);
  };

  const handleFileIdChange = (newFileId: string) => {
    if (onFileIdChange) {
      onFileIdChange(newFileId);
    }
  };

  const handleError = (error: string) => {
    setError(error);
    if (onError) {
      onError(error);
    }
  };

  const handleUploadStart = () => {
    setIsUploading(true);
  };

  const handleUploadComplete = (fileId: string) => {
    setIsUploading(false);
    handleFileIdChange(fileId);
  };

  const handleClick = () => {
    if (triggerClick) {
      triggerClick();
    }
  };

  const [triggerClick, setTriggerClick] = useState<(() => void) | null>(null);
  const handleTriggerRegistration = (trigger: () => void) => {
    setTriggerClick(() => trigger);
  };

  return (
    <UploadContainer onClick={handleClick}>
      <FileUpload
        fileId={fileId}
        onFileChange={handleFileChange}
        onFileIdChange={handleFileIdChange}
        onError={handleError}
        onUploadStart={handleUploadStart}
        onUploadComplete={handleUploadComplete}
        accept={accept}
        maxSize={maxSize}
        onClick={handleTriggerRegistration}
      />
      
      {isUploading && (
        <LoadingSpinner>Загрузка...</LoadingSpinner>
      )}
      
      {localFileUrl ? (
        <>
          <ImagePreview>
            <img src={localFileUrl} alt="Preview" />
          </ImagePreview>
          <ImageOverlay>
            <ChangeImageIcon>🔄</ChangeImageIcon>
            <ChangeImageText>Изменить изображение</ChangeImageText>
          </ImageOverlay>
        </>
      ) : fileId ? (
        <>
          <ImagePreview>
            <FileByIdContent fileId={fileId} />
          </ImagePreview>
          <ImageOverlay>
            <ChangeImageIcon>🔄</ChangeImageIcon>
            <ChangeImageText>Изменить изображение</ChangeImageText>
          </ImageOverlay>
        </>
      ) : (
        <ImageUploadDiv>
          <UploadIcon>⬆️</UploadIcon>
          <UploadText>{placeholder}</UploadText>
          <UploadSubtext>{subtext}</UploadSubtext>
        </ImageUploadDiv>
      )}
      
      {error && <ErrorMessage>{error}</ErrorMessage>}
    </UploadContainer>
  );
}; 