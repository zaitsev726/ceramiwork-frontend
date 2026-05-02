import { css } from 'styled-components';
import { Theme } from './theme';

type ThemedProps<P = object> = P & { theme: Theme };

export const flexCenter = css`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const container = css`
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 ${props => props.theme.spacing.md};
`;

export const card = css<ThemedProps<{ elevated?: boolean }>>`
    background: white;
    border-radius: ${props => props.theme.borderRadius.md};
    padding: ${props => props.theme.spacing.md};
    
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    
    ${props => props.elevated && `
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  `}
`;

export const truncate = css<ThemedProps<{ lines?: number }>>`
    overflow: hidden;
    text-overflow: ellipsis;

    ${props => props.lines && props.lines > 1
            ? `
      display: -webkit-box;
      -webkit-line-clamp: ${props.lines};
      -webkit-box-orient: vertical;
    `
            : 'white-space: nowrap;'
    }
`;

export const buttonBaseStyles = css<ThemedProps>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    font-weight: ${props => props.theme.typography.fontWeight.medium};
    transition: all ${props => props.theme.transition.base};
    cursor: pointer;
`;