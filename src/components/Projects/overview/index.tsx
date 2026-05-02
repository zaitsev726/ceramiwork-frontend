import React from 'react';
import styled from 'styled-components';
import { ProjectHero } from './hero/ProjectHero';
import { InvestmentMetrics } from './investmetrics/InvestmentMetrics';
import { Roadmap } from './roadmap/Roadmap';
import {useParams, useNavigate} from "react-router";
import {useAppSelector} from "../../../store";
import {routesPath} from "../../../routes/routesPath";
import {ArrowIcon} from "../../common/Icons/ArrowIcon";
import {ActiveButton, BackButton} from "../../common/Buttons/styles";
import {EditIcon} from "../../common/Icons/Editicon";
import {SharesPurchase} from "./purchase";
import { ProjectAttachmentsBlock } from './attachments';


const PageContainer = styled.div`
  min-height: 100vh;
  background-color: var(--light-grey);
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 12px 0;
`;

const Tooltip = styled.span`
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: all 0.2s ease;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: -6px;
    left: 50%;
    transform: translateX(-50%);
    border-width: 0 6px 6px 6px;
    border-style: solid;
    border-color: transparent transparent rgba(0, 0, 0, 0.8) transparent;
  }
`;

const EditButtonWrapper = styled.div`
  position: relative;

  &:hover ${Tooltip} {
    opacity: 1;
    visibility: visible;
  }
`;

export const ProjectItemPage: React.FC = () => {
    const params = useParams();
    const navigate = useNavigate();
    const { id = '' } = params;

    const { authUserPreview } = useAppSelector(state => state.auth);
    const isAdmin = authUserPreview.roles === 'ADMIN';

    return (id &&
        <PageContainer>
            <MainContent>
                <ButtonContainer>
                    <BackButton onClick={() => navigate(routesPath.projects)}>
                        <ArrowIcon/>
                        Вернуться к проектам
                    </BackButton>
                    {isAdmin && id && (
                        <EditButtonWrapper>
                            <ActiveButton
                                active={true}
                                onClick={() => navigate(routesPath.projectEdit.replace(':id', id))}
                            >
                                <EditIcon/>
                                Редактировать проект
                            </ActiveButton>
                        </EditButtonWrapper>
                    )}
                </ButtonContainer>

                <>
                    <ProjectHero projectId={id}/>
                    <InvestmentMetrics projectId={id}/>
                    <ProjectAttachmentsBlock projectId={id} />
                    <SharesPurchase projectId={id} />
                    <Roadmap projectId={id}/>
                </>
            </MainContent>
        </PageContainer>
    );
};
