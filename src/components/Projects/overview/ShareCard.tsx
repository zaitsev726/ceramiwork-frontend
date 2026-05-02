import React, {useState} from 'react';
import styled from 'styled-components';
import {IProjectItem, IProjectSharePreview} from "../../../store/projects/root/types";
import {SharePurchaseModal} from "./purchase/SharePurchaseModal";
import {ActiveButton} from "../../common/Buttons/styles";

const Card = styled.div`
  background-color: white;
  //border-radius: calc(var(--border-radius) + 8px);
  overflow: hidden;
  //box-shadow: 0 4px 8px rgba(0,0,0,0.05);
  //transition: transform 0.3s, box-shadow 0.3s;
  //border: 1px solid var(--medium-grey);
  //
  //&:hover {
  //  transform: translateY(-5px);
  //  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
  //}
`;

const CardHeader = styled.div`
  padding: 15px;
  background-color: var(--light-green);
  border-bottom: 1px solid var(--medium-grey);
`;

const CardTitle = styled.h3`
  font-weight: bold;
  color: var(--dark-grey);
`;

const CardContent = styled.div`
  padding: 20px;
`;

const Price = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: var(--primary-green);
  margin-bottom: 10px;
`;

const Details = styled.div`
  margin-bottom: 20px;
`;

const Detail = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
`;

const DetailLabel = styled.span`
  color: var(--dark-grey);
`;

const DetailValue = styled.span`
  font-weight: 500;
`;

const Status = styled.div<{ available: boolean }>`
  text-align: center;
  padding: 8px;
  border-radius: calc(var(--border-radius) + 8px);
  font-weight: 500;
  font-size: 14px;
  background-color: ${props => props.available ? 'var(--light-green)' : 'var(--medium-grey)'};
  color: ${props => props.available ? 'var(--dark-green)' : 'var(--dark-grey)'};
`;

export const ShareCard: React.FC<{
    project: IProjectItem,
    projectShare: IProjectSharePreview;
}> = ( {project, projectShare} ) => {
    const [showModal, setShowModal] = useState(false);

    const handleButtonClick = () => {
        if (!projectShare.participantId) {
            setShowModal(true);
        }
    };

    return (
    <Card>
      <CardHeader>
        <CardTitle>Доля №{projectShare.publicId}</CardTitle>
      </CardHeader>
      <CardContent>
        <Price>Стоимость: {projectShare.amountOfShare.toLocaleString()} ₽</Price>
        <Details>
          {/*<Detail>*/}
          {/*  <DetailLabel>Expected Return:</DetailLabel>*/}
          {/*  <DetailValue>{share.expectedReturn}%</DetailValue>*/}
          {/*</Detail>*/}
          {/*<Detail>*/}
          {/*  <DetailLabel>Annual Income:</DetailLabel>*/}
          {/*  <DetailValue>${share.annualIncome.toLocaleString()}</DetailValue>*/}
          {/*</Detail>*/}
          {/*<Detail>*/}
          {/*  <DetailLabel>Investment Term:</DetailLabel>*/}
          {/*  <DetailValue>{share.investmentTerm}</DetailValue>*/}
          {/*</Detail>*/}
        </Details>
        <Status available={!projectShare.participantId}>
          {!projectShare.participantId ? 'Доступно к покупке' : 'Продано'}
        </Status>
        <ActiveButton active={!projectShare.participantId} onClick={handleButtonClick}>
          {!projectShare.participantId ? 'Приобрести долю' : 'Недоступно к покупке'}
        </ActiveButton>
          <SharePurchaseModal
              visible={showModal}
              onHide={() => setShowModal(false)}
              project={project}
              projectShare={projectShare}
          />
      </CardContent>
    </Card>
  );
}; 