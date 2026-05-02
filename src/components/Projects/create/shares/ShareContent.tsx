import React, {FC, useState} from 'react';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {FormRow, FormGroup, Label} from './styles';
import { DocxUpload } from 'components/common/FileUpload/DocxUpload';
import {IFileInfoPreview} from "../../../../store/files/types";
import { EditableForm } from 'components/common/Form/EditableForm';
import { useEditableForm } from "../../../common/Form/useEditableForm";
import {useForm} from "react-hook-form";
import { useUpsertProjectInvestmentDocumentTemplateMutation } from 'store/projects/shares/files/api';
import {
    InvestmentDocumentTemplateType,
    InvestmentParticipationType,
    ProjectInvestmentDocumentTemplateViewPreview
} from 'store/projects/shares/files/types';
import {IProjectResponse} from "../../../../store/projects/root/types";

// Интерфейс для формы
interface IShareFormData {
    individualUserDocumentTemplateFileId: string;
    legalEntityDocumentTemplateFileId: string;
}



// Схема валидации
const shareSchema = yup.object().shape({
    individualUserDocumentTemplateFileId: yup.string(),
    legalEntityDocumentTemplateFileId: yup.string()
});

export const ShareContent: FC<{
    project: IProjectResponse;
    isEditingAllowed: boolean;
    shareTemplates: ProjectInvestmentDocumentTemplateViewPreview[];
}> = ({ project, isEditingAllowed, shareTemplates }) => {
    const [isLoading, setIsLoading] = useState(false);

    // Используем RTK Query хук для мутации документов
    const [upsertDocumentTemplate] = useUpsertProjectInvestmentDocumentTemplateMutation();

    const [legalEntityFile, setLegalEntityFile] = useState<IFileInfoPreview | undefined>(
        shareTemplates.find(template => template.participationType === InvestmentParticipationType.LEGAL)
            ?.fileInfo
        || undefined
    );
    const [individualFile, setIndividualFile] = useState<IFileInfoPreview | undefined>(
        shareTemplates.find(template => template.participationType === InvestmentParticipationType.INDIVIDUAL)
            ?.fileInfo
        || undefined
    );

    // Инициализируем значения формы
    const initialValues: IShareFormData = {
        individualUserDocumentTemplateFileId: individualFile?.id || '',
        legalEntityDocumentTemplateFileId: legalEntityFile?.id || '',
    };


    const { register, handleSubmit, formState, reset, setValue } = useForm<IShareFormData>({
        defaultValues: initialValues,
        resolver: yupResolver(shareSchema)
    });

    const saveShareData = async (formData: IShareFormData) => {
        const results = [];

        // Обработка документа для юридических лиц
        if (legalEntityFile?.id) {
            try {
                const legalEntityResult = await upsertDocumentTemplate({
                    projectId: project.id,
                    request: {
                        fileId: legalEntityFile.id,
                        templateType: InvestmentDocumentTemplateType.LOAN_AGREEMENT,
                        participationType: InvestmentParticipationType.LEGAL
                    }
                }).unwrap();
                results.push(legalEntityResult);
            } catch (error) {
                console.error('Failed to save legal entity document template:', error);
            }
        }

        // Обработка документа для физических лиц
        if (individualFile?.id) {
            try {
                const individualResult = await upsertDocumentTemplate({
                    projectId: project.id,
                    request: {
                        fileId: individualFile.id,
                        templateType: InvestmentDocumentTemplateType.LOAN_AGREEMENT,
                        participationType: InvestmentParticipationType.INDIVIDUAL
                    }
                }).unwrap();
                results.push(individualResult);
            } catch (error) {
                console.error('Failed to save individual document template:', error);
            }
        }

        return results;
    };

    const {
        isEditing,
        isSaving,
        dataWasSaved,
        handleEdit,
        handleCancel,
        handleSave
    } = useEditableForm(initialValues, saveShareData, {
        isNew: false,
        initialEditMode: false
    });

    const onSubmit = async (data: IShareFormData) => {
        try {
            await handleSave(data);
        } catch (error) {
            console.error('Failed to save share:', error);
        }
    };

    const handleLegalEntityFilePreviewChange = (newFile: IFileInfoPreview) => {
        setLegalEntityFile(newFile);
        setValue('legalEntityDocumentTemplateFileId', newFile?.id || '');
    };

    const handleIndividualFilePreviewChange = (newFile: IFileInfoPreview) => {
        setIndividualFile(newFile);
        setValue('individualUserDocumentTemplateFileId', newFile?.id || '');
    };

    const handleLegalEntityFileChange = (file: File) => {
        console.log('Legal entity file selected:', file.name);
    };

    const handleIndividualFileChange = (file: File) => {
        console.log('Individual file selected:', file.name);
    };

    const handleFileError = (error: string) => {
        console.error('File upload error:', error);
    };

    if (isLoading) {
        return (
            <div>Загрузка...</div>
        );
    }

    return (
        <EditableForm
            title="Документы доли проекта"
            isEditing={isEditing}
            isSaving={isSaving}
            dataWasSaved={dataWasSaved}
            onEdit={handleEdit}
            onCancel={() => {
                reset();
                handleCancel();
            }}
            onSave={handleSubmit(onSubmit)}
            editButtonDisabled={!isEditingAllowed}
        >
            <FormRow>
                <FormGroup>
                    <Label>Шаблон договора для юридических лиц</Label>
                    <DocxUpload
                        filePreview={legalEntityFile}
                        onFileChange={handleLegalEntityFileChange}
                        onFilePreviewChange={handleLegalEntityFilePreviewChange}                        onError={handleFileError}
                        accept=".doc,.docx"
                        disabled={!isEditingAllowed}
                        placeholder="Нажмите или перетащите для загрузки шаблона"
                        subtext="Поддерживаемые форматы: DOC, DOCX"
                    />
                </FormGroup>

                <FormGroup>
                    <Label>Шаблон договора для физических лиц</Label>
                    <DocxUpload
                        filePreview={individualFile}
                        onFileChange={handleIndividualFileChange}
                        onFilePreviewChange={handleIndividualFilePreviewChange}
                        onError={handleFileError}
                        accept=".doc,.docx"
                        disabled={!isEditingAllowed}
                        placeholder="Нажмите или перетащите для загрузки шаблона"
                        subtext="Поддерживаемые форматы: DOC, DOCX"
                    />
                </FormGroup>
            </FormRow>
        </EditableForm>
    );
};