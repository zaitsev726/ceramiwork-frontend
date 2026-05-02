import React from 'react';
import styled from 'styled-components';
import {buttonBaseStyles} from './../../../styles/mixins'

export const FormWrapper = styled.div`
    position: relative;
    background-color: ${props => props.theme.colors.white};
    border-radius: ${props => props.theme.borderRadius.lg};
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    padding: ${props => props.theme.spacing.xl};
    margin-bottom: ${props => props.theme.spacing.xl};
`;

const EditControls = styled.div`
    position: absolute;
    top: ${props => props.theme.spacing.lg};
    right: ${props => props.theme.spacing.lg};
    display: flex;
    gap: ${props => props.theme.spacing.sm};
`;

const ActionButton = styled.button<{ variant?: 'primary' | 'secondary' }>`
    ${buttonBaseStyles}
    padding: ${props => `${props.theme.spacing.sm} ${props.theme.spacing.md}`};
    border-radius: ${props => props.theme.borderRadius.sm};
    font-weight: ${props => props.theme.typography.fontWeight.medium};
    border: ${props => props.variant === 'primary'
            ? 'none'
            : `1px solid ${props.theme.colors.grey_medium}`};
    background-color: ${props => props.variant === 'primary'
            ? props.theme.colors.primary_green
            : props.theme.colors.white};
    color: ${props => props.variant === 'primary'
            ? props.theme.colors.white
            : props.theme.colors.grey_dark};

    &:hover {
        background-color: ${props => props.variant === 'primary'
                ? props.theme.colors.dark_green
                : props.theme.colors.grey_light};
    }

    &:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
`;

const EditButton = styled(ActionButton)`
    position: absolute;
    top: ${props => props.theme.spacing.lg};
    right: ${props => props.theme.spacing.lg};
`;

export interface EditableFormProps {
    title: string;
    isEditing: boolean;
    isSaving: boolean;
    isNew?: boolean;
    dataWasSaved?: boolean;
    onEdit: () => void;
    onCancel: () => void;
    onSave: () => void;
    children: React.ReactNode;
    editButtonDisabled?: boolean;
}

export const EditableForm: React.FC<EditableFormProps> = ({
  title,
  isEditing,
  isSaving,
  isNew = false,
  dataWasSaved = true,
  onEdit,
  onCancel,
  onSave,
  children,
  editButtonDisabled = false
}) => {
    return (
        <FormWrapper>
            <h2>{title}</h2>

            {isEditing ? (
                <EditControls>
                    {/* Кнопка отмены показывается только если это не новая запись или если данные уже были сохранены */}
                    {(!isNew || dataWasSaved) && (
                        <ActionButton onClick={onCancel}>Отменить</ActionButton>
                    )}
                    <ActionButton variant="primary" onClick={onSave} disabled={isSaving}>
                        {isSaving ? 'Сохранение...' : 'Сохранить'}
                    </ActionButton>
                </EditControls>
            ) : (
                !editButtonDisabled && <EditButton variant="primary" onClick={onEdit}>
                    Редактировать
                </EditButton>
            )}

            {children}
        </FormWrapper>
    );
};