import React, { FC } from 'react';
import styled from 'styled-components';
import { IProjectResponse} from 'store/projects/root/types';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { EditableForm } from 'components/common/Form/EditableForm';
import { useEditableForm } from "../../../common/Form/useEditableForm";
import { useGetProjectDetailsQuery, usePatchProjectMutation } from "../../../../store/projects/root/api";
import { QueryHandler } from "../../../common/DataQuery";
import { ToggleSwitch, ToggleSlider, ToggleContainer, ToggleLabel, ToggleInput, Label, Input, Text, Content, Textarea, FormGroup, ErrorMessage } from "./styles"
const schema = yup.object().shape({
  title: yup.string().required('Название проекта обязательно'),
  description: yup.string().required('Описание проекта обязательно'),
  published: yup.boolean(),
});

export const ProjectHeroEdit: FC<{
  projectId: string
}> = ({ projectId }) => {
  const query = useGetProjectDetailsQuery(projectId);

  return (
      <QueryHandler
          {...query}
          onRetry={query.refetch}
          errorComponent={<div>Не удалось загрузить данные проекта</div>}
      >
        {(project) => (
            <ProjectHeroEditContent
                project={project}
            />
        )}
      </QueryHandler>
  )
}

export const ProjectHeroEditContent: FC<{
  project: IProjectResponse
}> = ({ project }) => {
  const [patchProject] = usePatchProjectMutation();

  const { register, handleSubmit, formState: { errors, isValid }, reset, watch } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      title: project.title,
      description: project.description,
      published: project.published || false,
    }
  });

  const saveProject = async (formData: {
    title: string;
    description: string;
    published: boolean
  }) => {
    const patchRequest = {
      title: formData.title,
      description: formData.description,
      published: formData.published,
    }
    return await patchProject({projectId: project.id, request: patchRequest});
  };

  const {
    isEditing,
    isSaving,
    handleEdit,
    handleCancel,
    handleSave
  } = useEditableForm(project, saveProject);

  const onSubmit = async (data: { title: string; description: string; published: boolean }) => {
    await handleSave(data);
  };

  return (
      <EditableForm
          title="Основная информация"
          isEditing={isEditing}
          isSaving={isSaving}
          onEdit={handleEdit}
          onCancel={() => {
            reset();
            handleCancel();
          }}
          onSave={handleSubmit(onSubmit)}
          isNew={false}
          editButtonDisabled={false}
      >
        <Content>
          <Text>
            <FormGroup>
              <Label htmlFor="project-title">Название проекта</Label>
              <Input
                  type="text"
                  id="project-title"
                  {...register('title')}
                  disabled={!isEditing}
                  placeholder="Например: Жилой комплекс Green Acres"
              />
              {errors.title && <ErrorMessage>{errors.title.message}</ErrorMessage>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="project-description">Описание проекта</Label>
              <Textarea
                  id="project-description"
                  {...register('description')}
                  disabled={!isEditing}
                  placeholder="Предоставьте подробное описание вашего проекта..."
              />
              {errors.description && <ErrorMessage>{errors.description.message}</ErrorMessage>}
            </FormGroup>

            <ToggleContainer>
              <ToggleLabel htmlFor="project-published">Опубликовать проект</ToggleLabel>
              <ToggleSwitch>
                <ToggleInput
                    type="checkbox"
                    id="project-published"
                    disabled={!isEditing}
                    {...register('published')}
                />
                <ToggleSlider />
              </ToggleSwitch>
            </ToggleContainer>
          </Text>
        </Content>
      </EditableForm>
  );
};