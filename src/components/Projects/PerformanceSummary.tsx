import React, { FC } from 'react';
import styled from 'styled-components';

interface PerformanceSummaryBlockProps {
    type: 'business' | 'investment';
    priceAfterSelling: number;
    monthlyIncome?: number;
}

const PerformanceSummaryBlock: FC<PerformanceSummaryBlockProps> = ({
                                                                       type,
                                                                       priceAfterSelling,
                                                                       monthlyIncome
                                                                   }) => {
    return (
        <PerformanceSummary>
            <PerformanceIcon
                className={type === 'business' ? 'business-icon' : 'investment-icon'}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
            >
                {type === 'business' ? (
                    <>
                        <path d="M23 6l-9.5 9.5-5-5L0 19"></path>
                        <path d="M17 6h6v6"></path>
                    </>
                ) : (
                    <>
                        <path d="M12 2v20M17 5H7.5M17 19H7.5"></path>
                        <path d="M14 8l-2-3-2 3M14 16l-2 3-2-3"></path>
                    </>
                )}
            </PerformanceIcon>
            <span>
        {type === 'business' ? (
            <>
                <span style={{ fontWeight: 'bold' }}>{priceAfterSelling.toLocaleString()} ₽</span> стоимость сданного объекта
                <td/>
                <span style={{ fontWeight: 'bold' }}>{monthlyIncome?.toLocaleString() || '0'} ₽</span> ежемесячно            </>
        ) : (
            <>
                <span style={{ fontWeight: 'bold' }}>{priceAfterSelling.toLocaleString()} ₽</span> стоимость сданного объекта
            </>
        )}
      </span>
        </PerformanceSummary>
    );
};

const PerformanceSummary = styled.div`
  background-color: ${props => props.theme.colors.grey_light};
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.grey_dark};
  line-height: 1.4;
  display: flex;
  align-items: center;
`;

const PerformanceIcon = styled.svg`
  margin-right: ${props => props.theme.spacing.sm};
  flex-shrink: 0;
  width: 20px;
  height: 20px;

  &.business-icon {
    fill: ${props => props.theme.colors.primary_green};
  }

  &.investment-icon {
    fill: ${props => props.theme.colors.grey_dark};
  }
`;

export default PerformanceSummaryBlock;