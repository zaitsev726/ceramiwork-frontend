import React, { FC, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAppDispatch } from 'store';
import {fetchProjectById, fetchProjectShares, fetchProjectSteps} from 'store/projects/root/actions';
import { ProjectHeroEdit } from './hero/ProjectHeroEdit';
import { InvestmentMetricsEdit } from './investments/InvestmentMetricsEdit';
import { SharesGridEdit } from './shares/SharesGridEdit';
import { RoadmapEdit } from './steps/RoadmapEdit';
import { ProjectGalleryEdit } from './images/ProjectGalleryEdit';
import {BackButton} from "../../common/Buttons/styles";
import {useGetProjectDetailsQuery} from "../../../store/projects/root/api";
import {Loader} from "../../common/Loader";
import { ProjectAttachmentsEdit } from './attachments';

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: var(--background-color);
`;

const MainContent = styled.main`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

export const EditProjectPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleCancel = () => {
    navigate(`/projects/${id}`);
  };

  return (
    <PageContainer>
      <MainContent>
        <BackButton onClick={handleCancel}>
          ← Назад к проекту
        </BackButton>

        {id && (
            <>
              <ProjectHeroEdit projectId={id} />
              <ProjectGalleryEdit projectId={id} />
              <InvestmentMetricsEdit projectId={id} />
              <ProjectAttachmentsEdit projectId={id} />
              <SharesGridEdit projectId={id} />
              <RoadmapEdit projectId={id} />
            </>
        )}
      </MainContent>
    </PageContainer>
  );
};
