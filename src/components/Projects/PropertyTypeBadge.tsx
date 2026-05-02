import React, { FC } from 'react';
import styled from 'styled-components';
import { Theme } from '../../styles/theme';

export type PropertyTypeValue = 'business' | 'investment' | 'none';

interface PropertyTypeBadgeProps {
    type: PropertyTypeValue;
}

export const PropertyTypeBadge: FC<PropertyTypeBadgeProps> = ({ type }) => {
    const getBadgeClass = () => {
        switch (type) {
            case 'business':
                return 'business-badge';
            case 'investment':
                return 'investment-badge';
            case 'none':
                return 'empty-badge';
            default:
                return '';
        }
    };

    const getBadgeText = () => {
        switch (type) {
            case 'business':
                return 'Бизнес-недвижимость';
            case 'investment':
                return 'Инвестиционная недвижимость';
            case 'none':
                return 'Не заполнен';
            default:
                return '';
        }
    };

    return (
        <StyledPropertyTypeBadge className={getBadgeClass()}>
            {getBadgeText()}
        </StyledPropertyTypeBadge>
    );
};

const StyledPropertyTypeBadge = styled.div<{ theme: Theme }>`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  left: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.sm}`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: ${({ theme }) => theme.transition.base};

  &.business-badge {
    background-color: ${({ theme }) => theme.colors.primary_green};
    color: ${({ theme }) => theme.colors.white};
  }

  &.investment-badge {
    background-color: ${({ theme }) => theme.colors.grey_dark};
    color: ${({ theme }) => theme.colors.white};
  }

  &.empty-badge {
    background-color: #e74c3c;
    color: ${({ theme }) => theme.colors.white};
  }
`;

export default PropertyTypeBadge;