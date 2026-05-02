import React, { FC, useCallback, useState } from 'react';
import { QueryHandler } from '@/components/common/DataQuery';
import { useFindAllProjectImagesQuery } from '@/clients/projects/image/projectImageApi';
import { useSetupProjectImagesMutation } from '@/store/projects/images/api';
import { useEditableForm } from '@/components/common/Form/useEditableForm';
import { EditableForm } from '@/components/common/Form/EditableForm';
import {
  AddImageCard,
  AddImageIcon,
  DeleteButton,
  DragHandle,
  GalleryContainer,
  ImageCard,
  ImagesGrid,
  ImageWrapper,
  Label,
  MainButton,
  MainImageLabel
} from '@/components/Projects/create/images/styles';
import { DragDropContext, Draggable, Droppable, DropResult } from 'react-beautiful-dnd';
import { FileByIdContent } from '@/components/common/File/FileByIdContent';
import { ImageUpload } from '@/components/common/FileUpload/ImageUpload';
import { ProjectImagePreview } from '@/clients/projects/image/dto/response/ProjectImagePreview';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';

export const EditProjectGallery: FC<{ projectId: string }> = ({ projectId }) => {
  const imagesQuery = useWrappedRTKQuery(useFindAllProjectImagesQuery({ projectId })).flatMap(
    it => it.data
  );

  return (
    <QueryHandler {...imagesQuery}>
      {images => <ProjectGalleryEditContent images={images} projectId={projectId} />}
    </QueryHandler>
  );
};

const ProjectGalleryEditContent: FC<{
  images: ProjectImagePreview[];
  projectId: string;
}> = ({ images, projectId }) => {
  // Создаем структуру данных для хранения порядка изображений
  const [orderedImages, setOrderedImages] = useState<
    {
      id: string;
      fileId: string;
      isNew: boolean;
    }[]
  >(
    images.map((img, index) => ({
      id: `image-${index}`,
      fileId: img.fileId,
      isNew: false
    }))
  );

  const [newImageCounter, setNewImageCounter] = useState(0);

  const [setupProjectImages, { isLoading: isSettingUp }] = useSetupProjectImagesMutation();

  // Функция для сохранения галереи
  const saveGallery = async () => {
    try {
      // Извлекаем fileIds в правильном порядке
      const orderedFileIds = orderedImages.map(img => img.fileId);

      // Сохраняем все изображения в новом порядке
      await setupProjectImages({
        projectId,
        request: {
          imagesFilesIds: orderedFileIds
          // Добавим порядок как дополнительный параметр в API, если это возможно
          // order: orderedFileIds
        }
      }).unwrap();

      console.log('Галерея успешно сохранена');
    } catch (error) {
      console.error('Ошибка при сохранении галереи:', error);
    }
  };

  const { isEditing, isSaving, handleEdit, handleCancel, handleSave } = useEditableForm(
    images,
    saveGallery
  );

  // Обработчик добавления нового изображения
  const handleAddImage = (newFileId: string) => {
    const newImageId = `new-image-${newImageCounter}`;
    setNewImageCounter(prev => prev + 1);

    setOrderedImages(prev => [
      ...prev,
      {
        id: newImageId,
        fileId: newFileId,
        isNew: true
      }
    ]);
  };

  // Обработчик удаления изображения
  const handleDeleteImage = (id: string) => {
    setOrderedImages(prev => prev.filter(img => img.id !== id));
  };

  // Обработчик перетаскивания
  const onDragEnd = useCallback((result: DropResult) => {
    const { destination, source } = result;

    // Если перетаскивание было отменено или не изменило позицию
    if (
      !destination ||
      (destination.droppableId === source.droppableId && destination.index === source.index)
    ) {
      return;
    }

    setOrderedImages(prevImages => {
      const newOrderedImages = Array.from(prevImages);
      const [removed] = newOrderedImages.splice(source.index, 1);
      newOrderedImages.splice(destination.index, 0, removed);
      return newOrderedImages;
    });
  }, []);

  // Обработчик отмены редактирования
  const handleCancelEdit = () => {
    // Восстанавливаем исходный порядок изображений
    setOrderedImages(
      images.map((img, index) => ({
        id: `image-${index}`,
        fileId: img.fileId,
        isNew: false
      }))
    );
    handleCancel();
  };

  return (
    <EditableForm
      title='Галерея изображений'
      isEditing={isEditing}
      isSaving={isSaving}
      onEdit={handleEdit}
      onCancel={handleCancelEdit}
      onSave={handleSave}
      isNew={false}
      editButtonDisabled={false}>
      <GalleryContainer>
        <Label>Изображения проекта</Label>
        <MainImageLabel>
          Первое изображение в списке будет использоваться как главное
        </MainImageLabel>

        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId='gallery' direction='horizontal'>
            {provided => (
              <ImagesGrid {...provided.droppableProps} ref={provided.innerRef}>
                {orderedImages.map((image, index) => (
                  <Draggable
                    key={image.id}
                    draggableId={image.id}
                    index={index}
                    isDragDisabled={!isEditing}>
                    {(provided, snapshot) => (
                      <ImageCard
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        isDragging={snapshot.isDragging}
                        style={provided.draggableProps.style}>
                        <ImageWrapper>
                          <FileByIdContent fileId={image.fileId} />
                        </ImageWrapper>

                        {isEditing && (
                          <>
                            <DragHandle
                              {...provided.dragHandleProps}
                              title='Перетащите для изменения порядка'>
                              ⋮
                            </DragHandle>
                            <DeleteButton
                              onClick={() => handleDeleteImage(image.id)}
                              title='Удалить изображение'>
                              ×
                            </DeleteButton>
                          </>
                        )}

                        {index === 0 && <MainButton disabled={true}>Главное</MainButton>}
                      </ImageCard>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}

                {isEditing && (
                  <AddImageCard>
                    <ImageUpload
                      fileId=''
                      onFileChange={() => {}}
                      onFileIdChange={handleAddImage}
                      accept='image/*'
                      placeholder=''
                      buttonLabel=''
                      hidden>
                      <AddImageIcon>+</AddImageIcon>
                    </ImageUpload>
                  </AddImageCard>
                )}
              </ImagesGrid>
            )}
          </Droppable>
        </DragDropContext>
      </GalleryContainer>
    </EditableForm>
  );
};
