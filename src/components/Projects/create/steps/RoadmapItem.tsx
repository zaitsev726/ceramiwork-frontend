import {IProjectStepResponse, IUpsertProjectStepRequest} from "../../../../store/projects/steps/types";
import React, {FC, useState, useEffect} from "react";
import {useForm} from "react-hook-form";
import {
    useCreateProjectStepMutation,
    useUpdateProjectStepMutation
} from '../../../../store/projects/steps/api';
import {useEditableForm} from "../../../common/Form/useEditableForm";
import {EditableForm} from "../../../common/Form/EditableForm";
import {ImageUpload} from "../../../common/FileUpload/ImageUpload";
import {FormLayout, LeftColumn, RightColumn, FormRow, Label, Input, StatusToggle, Toggle, ToggleInput, Slider, ToggleLabel, StatusBadge, ItemActions, DeleteAction} from "./styles";

interface RoadmapItemProps {
    step: IProjectStepResponse;
    projectId: string;
    onDelete: (id: string) => void;
    onEdit: (step: IProjectStepResponse) => void;
}

export const RoadmapItem: FC<RoadmapItemProps> = ({ step, projectId, onDelete, onEdit }) => {
    const [createProjectStep] = useCreateProjectStepMutation();
    const [updateProjectStep] = useUpdateProjectStepMutation();

    const [imageId, setImageId] = useState(step.imageId || '');

    // Инициализация формы
    const { register, handleSubmit, setValue } = useForm<IUpsertProjectStepRequest>({
        defaultValues: {
            title: step.title || '',
            completionDate: step.completionDate || new Date().toISOString().split('T')[0],
            completed: step.completed || false,
            imageId: step.imageId || null
        }
    });

    // Обновляем значение imageId в форме при изменении
    useEffect(() => {
        setValue('imageId', imageId || null);
    }, [imageId, setValue]);

    // Функция для сохранения данных этапа
    const saveStepData = async (stepData: IUpsertProjectStepRequest) => {
        try {
            console.log('Saving step data:', stepData);
            if (step.id) {
                const response = await updateProjectStep({
                    stepId: step.id,
                    request: stepData
                }).unwrap();
                return response;
            } else {
                const response = await createProjectStep({
                    projectId,
                    request: stepData
                }).unwrap();
                return response;
            }
        } catch (error) {
            console.error('Ошибка сохранения шага:', error);
            return null;
        }
    };

    // Использование хука для управления состоянием формы
    const {
        isEditing,
        isSaving,
        isNew,
        dataWasSaved,
        handleEdit,
        handleCancel,
        handleSave
    } = useEditableForm(
        {
            title: step.title || '',
            completionDate: step.completionDate || new Date().toISOString().split('T')[0],
            completed: step.completed || false,
            imageId: step.imageId || null
        },
        saveStepData,
        {
            isNew: !step.id,
            initialEditMode: !step.id
        }
    );

    const onSubmit = async (data: IUpsertProjectStepRequest) => {
        try {
            // Убедимся, что imageId включен в данные формы
            const dataWithImage: IUpsertProjectStepRequest = {
                ...data,
                imageId: imageId || null
            };

            const result = await handleSave(dataWithImage);
            if (result) {
                onEdit(result as IProjectStepResponse);
            }
        } catch (error) {
            console.error('Failed to save step:', error);
        }
    };

    const handleImageChange = (file: File) => {
        console.log('Image file selected:', file.name);
    };

    const handleImageIdChange = (newImageId: string) => {
        setImageId(newImageId);
        setValue('imageId', newImageId || null);
    };

    return (
        <EditableForm
            title={`Этап проекта ${step.id ? `#${step.id}` : ''}`}
            isEditing={isEditing}
            isSaving={isSaving}
            isNew={isNew}
            dataWasSaved={dataWasSaved}
            onEdit={handleEdit}
            onCancel={handleCancel}
            onSave={handleSubmit(onSubmit)}
        >
            <FormLayout>
                <LeftColumn>
                    <FormRow>
                        <Label htmlFor={`step-date-${step.id || 'new'}`}>Дата</Label>
                        <Input
                            type="date"
                            id={`step-date-${step.id || 'new'}`}
                            {...register('completionDate')}
                            disabled={!isEditing}
                        />
                    </FormRow>

                    <FormRow>
                        <Label htmlFor={`step-title-${step.id || 'new'}`}>Название</Label>
                        <Input
                            type="text"
                            id={`step-title-${step.id || 'new'}`}
                            {...register('title')}
                            disabled={!isEditing}
                            placeholder="Например: Завершение строительства"
                        />
                    </FormRow>

                    <StatusToggle>
                        <Toggle>
                            <ToggleInput
                                type="checkbox"
                                {...register('completed')}
                                disabled={!isEditing}
                            />
                            <Slider />
                        </Toggle>
                        <ToggleLabel>Этап завершен</ToggleLabel>
                        {!isEditing && (
                            <StatusBadge completed={step.completed}>
                                {step.completed ? 'Завершен' : 'В процессе'}
                            </StatusBadge>
                        )}
                    </StatusToggle>
                </LeftColumn>

                <RightColumn>
                    <Label>Изображение</Label>
                    <ImageUpload
                        fileId={imageId}
                        onFileChange={handleImageChange}
                        onFileIdChange={handleImageIdChange}
                        placeholder="Нажмите для загрузки изображения"
                        subtext="Рекомендуемый размер: 1200 x 800 пикселей"
                    />
                </RightColumn>
            </FormLayout>

            {!isEditing && (
                <ItemActions>
                    <DeleteAction onClick={() => step.id ? onDelete(step.id) : onDelete(step.id || '')}>🗑️</DeleteAction>
                </ItemActions>
            )}
        </EditableForm>
    );
};