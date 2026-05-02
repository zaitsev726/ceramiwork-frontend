import styled from 'styled-components';
import { buttonBaseStyles } from '../../../styles/mixins';

const ButtonBase = styled.button`
    ${buttonBaseStyles}
    padding: ${props => `${props.theme.spacing.md} ${props.theme.spacing.lg}`};
    border-radius: ${props => props.theme.borderRadius.lg};
    cursor: pointer;
    text-align: center;
    width: 100%;
    margin-top: ${props => props.theme.spacing.md};

    svg {
        width: 20px;
        height: 20px;
        transition: transform 0.2s ease;
    }

    &:hover svg {
        transform: translateX(-2px);
    }
`;

export const ActiveButton = styled(ButtonBase)<{ active: boolean }>`
    cursor: ${props => props.active ? 'pointer' : 'not-allowed'};
    background-color: ${props => props.active
            ? props.theme.colors.primary_green
            : props.theme.colors.grey_medium};
    color: ${props => props.active ? props.theme.colors.white : props.theme.colors.text.primary};
    pointer-events: ${props => props.active ? 'auto' : 'none'};
    opacity: ${props => props.active ? 1 : 0.7};

    &:hover {
        ${props => props.active && `
      transform: translateY(-2px);
      background-color: ${props.theme.colors.primary_green};
    `}
    }

    &:disabled {
        cursor: not-allowed;
        pointer-events: none;
    }
`;

export const CancelButton = styled(ButtonBase)`
    background-color: ${props => props.theme.colors.grey_light};
    color: ${props => props.theme.colors.text.primary};
    border: 1px solid ${props => props.theme.colors.border};

    &:hover {
        transform: translateY(-2px);
        background-color: ${props => props.theme.colors.grey_medium};
    }
`;

export const BackButton = styled(ButtonBase)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  width: auto; /* переопределяем ширину 100% из ButtonBase */
  //margin-top: 0; /* переопределяем отступ из ButtonBase */
    margin-bottom: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.grey_light};
  color: ${props => props.theme.colors.grey_dark};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  font-size: 15px;
  transition: ${props => props.theme.transition.base};
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  &:hover {
    border-color: ${props => props.theme.colors.primary_green};
    color: ${props => props.theme.colors.primary_green};
    transform: translateX(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  }

  &:active {
    transform: translateX(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
`;