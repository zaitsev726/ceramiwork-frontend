import React, { useState } from 'react';
import { UniversalFileUpload } from './UniversalFileUpload';
import { FileInfoPreview } from '@/clients/filemanagement/dto/FileInfoPreview';

/**
 * Примеры использования UniversalFileUpload компонента
 */

// 1. Простая загрузка одного изображения для формы
export const SimpleImageUploadExample = () => {
  const [selectedImage, setSelectedImage] = useState<FileInfoPreview | null>(null);

  return (
    <UniversalFileUpload
      maxFiles={1}
      accept="image/*"
      currentFiles={selectedImage ? [selectedImage] : []}
      onFilesChange={(files) => setSelectedImage(files[0] || null)}
      uploadMode="form" // Только загружает, не прикрепляет
      label="Загрузить фотографию профиля"
      placeholder="Выберите изображение"
    />
  );
};

// 2. Загрузка документов с мгновенным прикреплением к проекту
export const ProjectDocumentsExample = ({ projectId }: { projectId: string }) => {
  const [attachedDocuments, setAttachedDocuments] = useState<FileInfoPreview[]>([]);

  const handleDocumentAttach = async (fileInfo: FileInfoPreview) => {
    // Здесь бы был вызов API для прикрепления к проекту
    console.log(`Прикрепляем документ ${fileInfo.id} к проекту ${projectId}`);
    // await attachDocumentToProject(projectId, fileInfo.id);
  };

  const handleDocumentRemove = async (fileId: string) => {
    // Здесь бы был вызов API для открепления от проекта
    console.log(`Открепляем документ ${fileId} от проекта ${projectId}`);
    // await detachDocumentFromProject(projectId, fileId);
  };

  return (
    <UniversalFileUpload
      maxFiles={10}
      accept=".pdf,.doc,.docx,.txt"
      multiple={true}
      currentFiles={attachedDocuments}
      onFilesChange={setAttachedDocuments}
      onFileAttach={handleDocumentAttach}
      onFileRemove={handleDocumentRemove}
      uploadMode="instant" // Загружает и сразу прикрепляет
      label="Документы проекта"
      placeholder="Загрузить документы"
      showPreview={true}
    />
  );
};

// 3. Загрузка множественных изображений для галереи
export const ImageGalleryExample = () => {
  const [galleryImages, setGalleryImages] = useState<FileInfoPreview[]>([]);

  return (
    <UniversalFileUpload
      maxFiles={20}
      accept="image/jpeg,image/png,image/webp"
      multiple={true}
      currentFiles={galleryImages}
      onFilesChange={setGalleryImages}
      uploadMode="form"
      label="Галерея изображений"
      placeholder="Добавить изображения в галерею"
      maxSize={5 * 1024 * 1024} // 5MB
      showPreview={true}
    />
  );
};

// 4. Замена существующего файла
export const ReplaceFileExample = () => {
  const [currentFile, setCurrentFile] = useState<FileInfoPreview>({
    id: 'existing-file-id',
    filenameData: {
      name: 'existing_document',
      extension: 'pdf'
    }
  });

  return (
    <UniversalFileUpload
      maxFiles={1}
      accept="*/*"
      currentFiles={[currentFile]}
      onFilesChange={(files) => setCurrentFile(files[0])}
      uploadMode="form"
      label="Заменить документ"
      placeholder="Выберите новый файл"
      showPreview={true}
    />
  );
};

// 5. Загрузка с кастомной обработкой
export const CustomHandlingExample = () => {
  const [files, setFiles] = useState<FileInfoPreview[]>([]);

  const handleCustomUpload = async (file: File): Promise<FileInfoPreview> => {
    // Кастомная логика загрузки
    console.log('Загружаем файл с кастомной логикой:', file.name);
    
    // Имитация API вызова
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: `custom-${Date.now()}`,
          filenameData: {
            name: file.name.split('.')[0],
            extension: file.name.split('.').pop() || ''
          }
        });
      }, 1000);
    });
  };

  return (
    <UniversalFileUpload
      maxFiles={5}
      accept="*/*"
      multiple={true}
      currentFiles={files}
      onFilesChange={setFiles}
      onFileUpload={handleCustomUpload}
      uploadMode="form"
      label="Загрузка с кастомной обработкой"
      placeholder="Файлы будут обработаны специальным образом"
    />
  );
};

// 6. Отключенное состояние
export const DisabledExample = () => {
  const existingFiles = [
    {
      id: 'file1',
      filenameData: { name: 'readonly_document', extension: 'pdf' }
    }
  ];

  return (
    <UniversalFileUpload
      currentFiles={existingFiles}
      disabled={true}
      label="Файлы только для просмотра"
      showPreview={true}
    />
  );
};

/**
 * Использование в форме этапов строительства
 */
export const ConstructionStageFormExample = () => {
  const [stageImage, setStageImage] = useState<FileInfoPreview | null>(null);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Создание этапа строительства</h3>
      
      <div>
        <label className="text-sm font-medium">Название этапа</label>
        <input className="w-full mt-1 p-2 border rounded" placeholder="Фундамент" />
      </div>

      <UniversalFileUpload
        maxFiles={1}
        accept="image/*"
        currentFiles={stageImage ? [stageImage] : []}
        onFilesChange={(files) => setStageImage(files[0] || null)}
        uploadMode="form"
        label="Изображение этапа"
        placeholder="Загрузить фотографию этапа"
        maxSize={10 * 1024 * 1024} // 10MB
        showPreview={true}
      />

      <div>
        <label className="text-sm font-medium">Дата завершения</label>
        <input type="date" className="w-full mt-1 p-2 border rounded" />
      </div>
    </div>
  );
};