import { useState } from 'react';

export interface EditableFormOptions {
    // Если true, форма откроется сразу в режиме редактирования
    initialEditMode?: boolean;
    // Если true, данные считаются новыми (не существующими в системе)
    isNew?: boolean;
}

export const useEditableForm = <T extends object>(
    initialData: T,
    onSave: (data: T) => Promise<any>,
    options: EditableFormOptions = {}
) => {
    const { initialEditMode = false, isNew = false } = options;

    // Если isNew = true, то сразу активируем режим редактирования
    const [isEditing, setIsEditing] = useState(initialEditMode || isNew);
    const [formData, setFormData] = useState<T>(initialData);
    const [isSaving, setIsSaving] = useState(false);

    // Для отслеживания, были ли данные сохранены хотя бы раз
    const [dataWasSaved, setDataWasSaved] = useState(!isNew);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancel = () => {
        // Если данные еще не были сохранены и это новая запись,
        // не сбрасываем режим редактирования
        if (!dataWasSaved && isNew) {
            setFormData(initialData);
        } else {
            setFormData(initialData);
            setIsEditing(false);
        }
    };

    const handleChange = (field: keyof T, value: unknown) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async (data?: T) => {
        setIsSaving(true);
        try {
            // Используем переданные данные или текущие formData
            const dataToSave = data || formData;
            const result = await onSave(dataToSave);
            if (data) {
                setFormData(data);
            }
            setDataWasSaved(true);
            setIsEditing(false);
            return result;
        } catch (error) {
            console.error('Ошибка сохранения:', error);
            throw error;
        } finally {
            setIsSaving(false);
        }
    };

    return {
        isEditing,
        isSaving,
        isNew,
        dataWasSaved,
        formData,
        handleEdit,
        handleCancel,
        handleChange,
        handleSave,
        setFormData
    };
};