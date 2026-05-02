import React, {FC} from 'react';
import { useGetProjectDetailsQuery } from '../../../../store/projects/root/api';
import { useGetProjectInvestmentDocumentTemplatesQuery } from '../../../../store/projects/shares/files/api';
import {ErrorMessage} from '../hero/styles';
import {Loader} from "../../../common/Loader";
import {Section, Container, Title, ItemsContainer} from './styles';
import {ShareContent} from './ShareContent';

export const SharesGridEdit: FC<{
    projectId: string
}> = ({ projectId }) => {
  const {
    data: projectDetails,
    isLoading: isLoadingProjectDetails,
    error: projectDetailsError
  } = useGetProjectDetailsQuery(projectId);

  const {
    data: documentTemplates,
    isLoading: isLoadingTemplates,
    error: templatesError
  } = useGetProjectInvestmentDocumentTemplatesQuery({
    projectId,
    pageSize: 100 // или другое подходящее значение
  });

  // Проверка состояния загрузки
  if (isLoadingProjectDetails || isLoadingTemplates) {
    return <Loader />;
  }

  // Проверка на ошибки
  if (projectDetailsError || templatesError) {
    return (
        <ErrorMessage>
            Ошибка при загрузке данных:
            {projectDetailsError
                    ? 'Не удалось загрузить информацию о проекте'
                    : 'Не удалось загрузить список документов'
            }
        </ErrorMessage>
    );
  }

  // Если всё загружено успешно, отображаем основной контент
    return (
        <Section>
            <Container>
                <Title>Доли проекта</Title>
                <ItemsContainer>
                    <ShareContent
                        project={projectDetails}
                        isEditingAllowed={!projectDetails.published}
                        shareTemplates={documentTemplates.data}
                    />
                </ItemsContainer>
            </Container>
        </Section>
    );
};