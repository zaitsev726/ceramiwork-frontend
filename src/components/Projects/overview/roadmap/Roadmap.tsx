import React, {FC, useState} from 'react';
import { RoadmapStep } from './RoadmapStep';
import {IProjectStepResponse} from "../../../../store/projects/steps/types";
import {ActiveButton} from "../../../common/Buttons/styles";
import {QueryHandler} from "../../../common/DataQuery";
import {useGetProjectStepsQuery} from "../../../../store/projects/steps/api";
import {Section, Timeline, Title} from "./styles";

export const Roadmap: FC<{ projectId: string }> = ({ projectId }) => {
  const query = useGetProjectStepsQuery({projectId: projectId});

  return (
      <QueryHandler
          {...query}
          onRetry={query.refetch}
          errorComponent={<div>Не удалось загрузить этапы проекта</div>}
      >
        {(page) => (
            <RoadmapContent
                steps={page.data}
            />
        )}
      </QueryHandler>
  )
}

export const RoadmapContent: FC<{ steps: IProjectStepResponse[] }> = ({ steps }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const displayedSteps = isExpanded ? steps : steps.slice(0, 2);

  return (
    <Section>
      <Title>Дорожная карта проекта</Title>
      <Timeline>
        {displayedSteps.map((step, index) => (
          <RoadmapStep key={index} {...step} />
        ))}
      </Timeline>
      {steps.length > 2 && (
        <ActiveButton active={true} onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? 'Показать меньше' : 'Показать больше'}
        </ActiveButton>
      )}
    </Section>
  );
}; 