import React, {FC, useEffect} from 'react';
import styled from 'styled-components';
import { ShareCard } from './ShareCard';
import {IProjectItem} from "../../../store/projects/root/types";
import {useAppDispatch, useAppSelector} from "../../../store";
import {fetchProjectShares} from "../../../store/projects/root/actions";
import {GridItem, ResponsiveGrid} from "../../common/Collections/styles";

const Section = styled.section`
  padding: 20px 0;
  margin: 15px 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: bold;
  margin: 20px 0 20px;
  position: relative;
  display: inline-block;
  padding-bottom: 10px;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: var(--primary-green);
  }
`;

const InvestProgress = styled.div`
    background-color: white;
    padding: 16px;
    margin-bottom: 20px;
    border-radius: calc(var(--border-radius) + 8px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.05);
    position: relative;
    padding-top: 30px; /* Added padding to accommodate the labels */
`;

const ProgressBar = styled.div`
    width: 100%;
    height: 8px;
    background-color: var(--medium-grey);
    border-radius: 4px;
    position: relative;
`;

const ProgressStart = styled.div`
    position: absolute;
    left: 0;
    top: -20px;
    font-size: 14px;
    color: var(--dark-grey);
`;

const ProgressEnd = styled.div`
    position: absolute;
    right: 0;
    top: -20px;
    font-size: 14px;
    font-weight: bold;
    color: var(--primary-green);
`;

const ProgressFill = styled.div<{ percentage: number }>`
    width: ${props => props.percentage}%;
    height: 100%;
    background-color: var(--primary-green);
    border-radius: 4px;
`;

export const SharesGrid: FC<{
  project?: IProjectItem
}> = ({ project }) => {
  const dispatch = useAppDispatch();

  const { projectShares }  = useAppSelector(state => state.projects.project);

  useEffect(() => {
    if (project !== undefined) {
      dispatch(fetchProjectShares({ projectId: project.id }));
    }
  }, [project?.id]);

  const [boughtSharesPrice, setBoughtSharesPrice] = React.useState<number>(0);
  const [availableSharesPrice, setAvailableSharesPrice] = React.useState<number>(0);

  useEffect(() => {
    setBoughtSharesPrice(
        projectShares.filter(item => item.participantId)
            .reduce((sum, current) => sum + current.amountOfShare, 0)
    );

    setAvailableSharesPrice(
        projectShares.filter(item => !item.participantId)
            .reduce((sum, current) => sum + current.amountOfShare, 0)
    );
  }, [projectShares]);


  return (project &&
    <Section>
      <Container>
        <Title>Доли проекта</Title>
        {projectShares ?
         <InvestProgress>
            <ProgressBar>
              <ProgressStart>Приобретено: {boughtSharesPrice.toLocaleString()} ₽</ProgressStart>
              <ProgressEnd>Осталось приобрести: {availableSharesPrice.toLocaleString()} ₽</ProgressEnd>
              <ProgressFill percentage={boughtSharesPrice / (boughtSharesPrice + availableSharesPrice) * 100} />
            </ProgressBar>
          </InvestProgress>
        : <></>
        }
        <ResponsiveGrid>
          {projectShares.map((share, index) => (
              <GridItem key={index}>
                <ShareCard key={index} project={project} projectShare={share} />
              </GridItem>
          ))}
        </ResponsiveGrid>
      </Container>
    </Section>
  );
}; 