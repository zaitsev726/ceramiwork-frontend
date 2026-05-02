import React, { FC, useState } from 'react';
import {QueryHandler} from "../../../common/DataQuery";
import {useGetProjectStepsQuery, useDeleteProjectStepMutation} from "../../../../store/projects/steps/api";
import {IProjectStepResponse} from "../../../../store/projects/steps/types";
import {Section, Container, SectionHeader, ItemsContainer, AddItemButton, Title, ToggleButton, CollapsibleContent} from "./styles"
import {RoadmapItem} from "./RoadmapItem";

export const RoadmapEdit: FC<{
  projectId: string
}> = ({ projectId }) => {
  const query = useGetProjectStepsQuery({ projectId: projectId });

  return (
      <QueryHandler
          {...query}
          onRetry={query.refetch}
          errorComponent={<div>Не удалось загрузить данные проекта</div>}
      >
        {(steps) => (
            <RoadmapEditContent initialSteps={steps.data} projectId={projectId}/>
        )}
      </QueryHandler>
  )
}

const RoadmapEditContent: FC<{
  initialSteps: IProjectStepResponse[],
  projectId: string
}> = ({ initialSteps, projectId }) => {
  const [steps, setSteps] = useState<IProjectStepResponse[]>(initialSteps || []);
  const [deleteProjectStep] = useDeleteProjectStepMutation();

  // Состояние для сворачивания/разворачивания списка
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleAddStep = () => {
    const newStep = {
      title: '',
      completed: false,
      completionDate: new Date().toISOString().split('T')[0],
      imageId: ''
    } as IProjectStepResponse;

    setSteps([newStep, ...steps]);
  };

  const handleDeleteStep = async (id?: string) => {
    if (!id) {
      // Удаляем локальный этап, который еще не сохранен
      setSteps(prevSteps => {
        const newSteps = [...prevSteps];
        const index = newSteps.findIndex(step => !step.id);
        if (index !== -1) newSteps.splice(index, 1);
        return newSteps;
      });
      return;
    }

    try {
      await deleteProjectStep(id).unwrap();
      setSteps(prevSteps => prevSteps.filter(step => step.id !== id));
    } catch (error) {
      console.error('Ошибка при удалении этапа:', error);
    }
  };

  const handleEditStep = (updatedStep: IProjectStepResponse) => {
    setSteps(prevSteps => {
      return prevSteps.map(step => {
        // Если ID существует и совпадает - обновляем этап
        if (updatedStep.id && step.id === updatedStep.id) {
          return updatedStep;
        }
        // Если обновляемый этап получил ID, а в списке есть этап без ID - заменяем
        if (updatedStep.id && !step.id) {
          return updatedStep;
        }
        return step;
      });
    });
  };

  return (
      <Section>
        <Container>
          <SectionHeader onClick={toggleCollapse}>
            <Title>Дорожная карта проекта</Title>
            <ToggleButton className={isCollapsed ? 'collapsed' : ''}>
              ▼
            </ToggleButton>
          </SectionHeader>

          <CollapsibleContent isVisible={!isCollapsed}>
            <AddItemButton onClick={handleAddStep}>
              <span>+</span> Добавить новый этап
            </AddItemButton>

            <ItemsContainer>
              {steps.map((step, index) => (
                  <RoadmapItem
                      key={step.id || `new-step-${index}`}
                      step={step}
                      projectId={projectId}
                      onDelete={handleDeleteStep}
                      onEdit={handleEditStep}
                  />
              ))}
            </ItemsContainer>
          </CollapsibleContent>
        </Container>
      </Section>
  );
};
