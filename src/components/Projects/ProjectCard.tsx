import React, { FC } from 'react';
import styled from 'styled-components';
import {useNavigate} from "react-router";
import {IProjectPreview} from "../../store/projects/root/types";
import PerformanceSummaryBlock from './PerformanceSummary';
import PropertyTypeBadge from './PropertyTypeBadge';
import {card} from "../../styles/mixins";
import { FileByIdContent } from '../common/File/FileByIdContent';


export const ProjectItem: FC<{ item: IProjectPreview }> = ({ item }) => {
    const navigate = useNavigate();

    // Определяем тип проекта, добавляя 'none' для случая с пустыми данными
    const investmentCharacteristics = item?.investmentCharacteristics;
    const type = !investmentCharacteristics ? 'none' :
        (investmentCharacteristics.monthlyIncome && investmentCharacteristics.monthlyIncome !== 0 ? 'business' : 'investment');

    const handleClick = () => {
        navigate(`/projects/${item.id}`);
    };

    return (
        <PropertyCard onClick={handleClick}>
            <PropertyImage>
                {item.mainImageId ? (
                    <FileByIdContent fileId={item.mainImageId} />
                ) : (
                    <img className='engineering-projects-cart__img engineering-projects-cart__img--empty' src='/images/empty-house.svg' alt='#' />
                )}
                <PropertyTypeBadge type={type} />
            </PropertyImage>
            <PropertyContent>
                <PropertyTitle>{item.title}</PropertyTitle>

                {type !== 'none' && (
                    <>
                        <MetricsRow>
                            <Metric>
                                <MetricValue className="price-metric">{investmentCharacteristics?.totalPrice?.toLocaleString()} ₽</MetricValue>
                                <MetricLabel>Цена</MetricLabel>
                            </Metric>
                            <Metric>
                                <MetricValue>{investmentCharacteristics?.investmentPeriod}</MetricValue>
                                <MetricLabel>Период сдачи</MetricLabel>
                            </Metric>
                        </MetricsRow>
                        <PerformanceSummaryBlock
                            type={type}
                            priceAfterSelling={investmentCharacteristics.priceAfterSelling}
                            monthlyIncome={investmentCharacteristics.monthlyIncome}
                        />
                    </>
                )}
            </PropertyContent>
        </PropertyCard>
    );
};

// Styled Components
const PropertyCard = styled.div`
    cursor: pointer;
    ${card}
`;

const PropertyImage = styled.div`
    position: relative;
    height: 220px;
    overflow: hidden;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;

const PropertyContent = styled.div`
    padding: ${props => props.theme.spacing.md};
`;

const PropertyTitle = styled.h3`
    font-size: ${props => props.theme.typography.fontSize.lg};
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.text.primary};
    margin-bottom: ${props => props.theme.spacing.sm};
    line-height: 1.3;
`;

const MetricsRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${props => props.theme.spacing.md};
    padding-bottom: ${props => props.theme.spacing.md};
    border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const Metric = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
`;

const MetricValue = styled.div`
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.xs};

  &.price-metric {
    color: ${props => props.theme.colors.primary_green};
    font-size: ${props => props.theme.typography.fontSize.lg};
  }

  &.roi-metric {
    color: ${props => props.theme.colors.primary_green};
    font-size: ${props => props.theme.typography.fontSize.lg};
  }
`;

const MetricLabel = styled.div`
    font-size: ${props => props.theme.typography.fontSize.sm};
    color: ${props => props.theme.colors.text.secondary};
`;