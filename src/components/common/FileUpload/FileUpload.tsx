import React, { FC, useState } from 'react';
import { useAppDispatch } from 'store';
import { uploadFile } from 'store/files/actions';
import {IFileInfoPreview} from "../../../store/files/types";

export interface FileUploadProps {
  filePreview?: IFileInfoPreview;
  onFileChange: (file: File) => void;
  onFilePreviewChange?: (file: IFileInfoPreview) => void;
  onError?: (error: string) => void;
  onUploadStart?: () => void;
  onUploadComplete?: (fileId: string) => void;
  accept?: string;
  maxSize?: number; // in bytes
  onClick?: (triggerClick: () => void) => void;
}

export const FileUpload: FC<FileUploadProps> = ({
  filePreview,
  onFileChange,
  onFilePreviewChange,
  onError,
  onUploadStart,
  onUploadComplete,
  accept = '*',
  maxSize = 5 * 1024 * 1024, // 5MB default
  onClick,
}) => {
  const dispatch = useAppDispatch();
  const [isUploading, setIsUploading] = useState(false);

  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerFileSelect = React.useCallback(() => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  }, []);

  React.useEffect(() => {
    if (onClick) {
      onClick(triggerFileSelect);
    }
  }, [onClick, triggerFileSelect]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    const file = files[0];
    
    try {
      // Validate file size
      if (file.size > maxSize) {
        const errorMessage = `File size exceeds the maximum allowed size of ${maxSize / (1024 * 1024)}MB`;
        if (onError) {
          onError(errorMessage);
        }
        return;
      }
      
      // Validate file type
      if (accept !== '*') {
        const acceptedTypes = accept.split(',').map(type => type.trim());
        const fileType = file.type;
        const isAccepted = acceptedTypes.some(type => {
          if (type.startsWith('.')) {
            return file.name.toLowerCase().endsWith(type.toLowerCase());
          }
          return fileType.match(new RegExp(type.replace('*', '.*')));
        });
        
        if (!isAccepted) {
          const errorMessage = `File type not accepted. Accepted types: ${accept}`;
          if (onError) {
            onError(errorMessage);
          }
          return;
        }
      }
      
      onFileChange(file);

      if (onUploadStart) {
        onUploadStart();
      }
      setIsUploading(true);
      
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await dispatch(uploadFile(formData)).unwrap();
      const preview = {
        id: response.fileId,
        name: response.filenameData.name,
        extension: response.filenameData.extension,
      }
      if (onFilePreviewChange) {
        onFilePreviewChange(response);
      }
      
      if (onUploadComplete) {
        onUploadComplete(response.id);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to upload file';
      if (onError) {
        onError(errorMessage);
      }
    } finally {
      setIsUploading(false);
    }
  };

  console.log("accepts", accept)

  return (
    <input
        ref={inputRef}
      type="file" 
      style={{ display: 'none' }} 
      onChange={handleFileChange}
      accept={accept}
    />
  );
}; 