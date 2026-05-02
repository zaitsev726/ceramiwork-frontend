import React, { FC, useState, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { 
  Upload, 
  File, 
  Image as ImageIcon, 
  FileText, 
  X, 
  Eye, 
  Download,
  Camera,
  Plus,
  Trash2
} from 'lucide-react';
import { useUploadFileMutation } from '@/clients/filemanagement/filesApi';
import { FileInfoPreview } from '@/clients/filemanagement/dto/FileInfoPreview';
import { FileByIdContent } from '@/components/common/File/FileByIdContent';

export interface UniversalFileUploadProps {
  // Конфигурация
  maxFiles?: number;
  accept?: string;
  maxSize?: number; // в байтах
  multiple?: boolean;
  
  // Текущие файлы
  currentFiles?: FileInfoPreview[];
  
  // Callbacks
  onFilesChange?: (files: FileInfoPreview[]) => void;
  onFileUpload?: (file: File) => Promise<FileInfoPreview>;
  onFileRemove?: (fileId: string) => Promise<void>;
  onFileAttach?: (fileInfo: FileInfoPreview) => Promise<void>;
  
  // Настройка поведения
  uploadMode?: 'form' | 'instant'; // form - только загружает, instant - загружает и прикрепляет
  showPreview?: boolean;
  
  // UI настройки
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export const UniversalFileUpload: FC<UniversalFileUploadProps> = ({
  maxFiles = 1,
  accept = '*/*',
  maxSize = 10 * 1024 * 1024, // 10MB по умолчанию
  multiple = false,
  currentFiles = [],
  onFilesChange,
  onFileUpload,
  onFileRemove,
  onFileAttach,
  uploadMode = 'form',
  showPreview = true,
  label,
  placeholder = 'Загрузить файлы',
  className = '',
  disabled = false
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<FileInfoPreview | null>(null);
  const [dragActive, setDragActive] = useState(false);
  
  const [uploadFile] = useUploadFileMutation();

  // Проверка типа файла
  const getFileType = useCallback((file: FileInfoPreview): 'image' | 'document' => {
    if (!file.filenameData) return 'image'; // Если нет filenameData, то это картинка
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp'];
    return imageExtensions.includes(file.filenameData.extension.toLowerCase()) ? 'image' : 'document';
  }, []);

  // Получение иконки файла
  const getFileIcon = useCallback((file: FileInfoPreview) => {
    const type = getFileType(file);
    return type === 'image' ? 
      <ImageIcon className="w-5 h-5" /> : 
      <FileText className="w-5 h-5" />;
  }, [getFileType]);

  // Обработка загрузки файлов
  const handleFileUpload = useCallback(async (files: File[]) => {
    if (disabled || isUploading) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      const uploadPromises = files.map(async (file) => {
        // Валидация размера
        if (file.size > maxSize) {
          throw new Error(`Файл "${file.name}" превышает максимальный размер ${Math.round(maxSize / 1024 / 1024)}МБ`);
        }

        // Валидация типа
        if (accept !== '*/*') {
          const acceptedTypes = accept.split(',').map(type => type.trim());
          const isAccepted = acceptedTypes.some(type => {
            if (type.startsWith('.')) {
              return file.name.toLowerCase().endsWith(type.toLowerCase());
            }
            return file.type.match(new RegExp(type.replace('*', '.*')));
          });
          
          if (!isAccepted) {
            throw new Error(`Файл "${file.name}" не поддерживается. Разрешенные типы: ${accept}`);
          }
        }

        // Загрузка файла
        if (onFileUpload) {
          return await onFileUpload(file);
        } else {
          return await uploadFile(file).unwrap();
        }
      });

      const uploadedFiles = await Promise.all(uploadPromises);
      
      // В режиме instant сразу прикрепляем файлы
      if (uploadMode === 'instant' && onFileAttach) {
        await Promise.all(uploadedFiles.map(fileInfo => onFileAttach(fileInfo)));
      }

      // Обновляем список файлов
      if (onFilesChange) {
        const newFiles = multiple ? [...currentFiles, ...uploadedFiles] : uploadedFiles;
        onFilesChange(newFiles.slice(0, maxFiles));
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Ошибка при загрузке файла';
      setUploadError(message);
      console.error('File upload error:', error);
    } finally {
      setIsUploading(false);
    }
  }, [
    disabled, isUploading, maxSize, accept, onFileUpload, uploadFile, 
    uploadMode, onFileAttach, onFilesChange, currentFiles, multiple, maxFiles
  ]);

  // Обработка удаления файла
  const handleFileRemove = useCallback(async (fileId: string) => {
    try {
      if (onFileRemove) {
        await onFileRemove(fileId);
      }
      
      if (onFilesChange) {
        const updatedFiles = currentFiles.filter(f => f.id !== fileId);
        onFilesChange(updatedFiles);
      }
    } catch (error) {
      console.error('File remove error:', error);
      setUploadError('Ошибка при удалении файла');
    }
  }, [onFileRemove, onFilesChange, currentFiles]);

  // Обработка выбора файлов
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const remainingSlots = maxFiles - currentFiles.length;
      const filesToUpload = files.slice(0, remainingSlots);
      handleFileUpload(filesToUpload);
    }
    e.target.value = '';
  }, [handleFileUpload, maxFiles, currentFiles.length]);

  // Drag & Drop обработчики
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setDragActive(true);
    }
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const remainingSlots = maxFiles - currentFiles.length;
      const filesToUpload = files.slice(0, remainingSlots);
      handleFileUpload(filesToUpload);
    }
  }, [handleFileUpload, maxFiles, currentFiles.length]);

  const canUploadMore = currentFiles.length < maxFiles;
  const isMultipleAllowed = multiple && canUploadMore;

  return (
    <div className={`space-y-4 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-foreground block">
          {label}
        </label>
      )}

      {/* Отображение текущих файлов */}
      {currentFiles.length > 0 && (
        <div className="grid gap-3">
          {currentFiles.map((file) => (
            <FilePreviewCard
              key={file.id}
              file={file}
              fileType={getFileType(file)}
              onRemove={() => handleFileRemove(file.id)}
              onPreview={() => setPreviewFile(file)}
              showPreview={showPreview}
              disabled={disabled}
            />
          ))}
        </div>
      )}

      {/* Зона загрузки */}
      {canUploadMore && (
        <Card className={`
          relative transition-all duration-200 cursor-pointer hover:shadow-lg
          ${dragActive ? 'border-primary bg-accent/50' : 'border-border hover:border-accent'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}>
          <CardContent className="p-6">
            <div
              className="relative"
              onDragEnter={handleDragIn}
              onDragLeave={handleDragOut}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                accept={accept}
                multiple={isMultipleAllowed}
                onChange={handleInputChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                disabled={disabled || isUploading}
              />
              
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-muted to-muted/50 rounded-xl flex items-center justify-center">
                    {isUploading ? (
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Upload className="w-8 h-8 text-muted-foreground" />
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-foreground">
                    {isUploading ? 'Загрузка файлов...' : placeholder}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Перетащите файлы сюда или нажмите для выбора
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
                    <Badge variant="secondary">
                      Макс. {Math.round(maxSize / 1024 / 1024)}МБ
                    </Badge>
                    {accept !== '*/*' && (
                      <Badge variant="secondary">
                        {accept}
                      </Badge>
                    )}
                    {maxFiles > 1 && (
                      <Badge variant="secondary">
                        До {maxFiles} файлов
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Ошибки */}
      {uploadError && (
        <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
          <p className="text-sm text-destructive">{uploadError}</p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setUploadError(null)}
            className="mt-2 h-auto p-0 text-destructive hover:text-destructive"
          >
            Закрыть
          </Button>
        </div>
      )}

      {/* Модальное окно предварительного просмотра */}
      <FilePreviewModal
        file={previewFile}
        isOpen={!!previewFile}
        onClose={() => setPreviewFile(null)}
      />
    </div>
  );
};

// Компонент карточки файла
const FilePreviewCard: FC<{
  file: FileInfoPreview;
  fileType: 'image' | 'document';
  onRemove: () => void;
  onPreview: () => void;
  showPreview: boolean;
  disabled: boolean;
}> = ({ file, fileType, onRemove, onPreview, showPreview, disabled }) => {
  return (
    <Card className="transition-all duration-200 hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          {/* Превью или иконка */}
          <div className="flex-shrink-0">
            {showPreview ? (
              <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden">
                <FileByIdContent 
                  fileId={file.id} 
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-12 h-12 bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center">
                {fileType === 'image' ? (
                  <ImageIcon className="w-6 h-6 text-muted-foreground" />
                ) : (
                  <FileText className="w-6 h-6 text-muted-foreground" />
                )}
              </div>
            )}
          </div>

          {/* Информация о файле */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">
              {file.filenameData?.name || 'Изображение'}
            </p>
            <p className="text-sm text-muted-foreground">
              {file.filenameData?.extension?.toUpperCase() || 'IMAGE'}
            </p>
          </div>

          {/* Действия */}
          <div className="flex items-center gap-2">
            {showPreview && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onPreview}
                disabled={disabled}
                className="gap-2"
              >
                <Eye className="w-4 h-4" />
                Просмотр
              </Button>
            )}
            
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onRemove}
              disabled={disabled}
              className="gap-2 hover:bg-destructive hover:text-destructive-foreground"
            >
              <Trash2 className="w-4 h-4" />
              Удалить
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Модальное окно предварительного просмотра
const FilePreviewModal: FC<{
  file: FileInfoPreview | null;
  isOpen: boolean;
  onClose: () => void;
}> = ({ file, isOpen, onClose }) => {
  if (!file) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            {file.filenameData ? `${file.filenameData.name}.${file.filenameData.extension}` : 'Файл'}
          </DialogTitle>
          <DialogDescription>
            Предварительный просмотр файла. Нажмите ESC или кликните вне окна для закрытия.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-full max-h-[70vh] bg-muted rounded-lg overflow-hidden">
              <FileByIdContent 
                fileId={file.id} 
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>
          </div>
          
          {/* Информация о файле */}
          <div className="text-center text-sm text-muted-foreground">
            <p>
              {file.filenameData ? `${file.filenameData.name}.${file.filenameData.extension}` : 'Файл'}
            </p>
            <p className="text-xs mt-1">
              ID: {file.id}
            </p>
          </div>
          
          <div className="flex justify-center gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Закрыть
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};