import { createGlobalStyle } from 'styled-components';
import { Theme } from './theme';

export const GlobalStyles = createGlobalStyle<{ theme: Theme }>`
  body {
    font-family: ${props => props.theme.typography.fontFamily};
    font-size: ${props => props.theme.typography.fontSize.md};
    line-height: 1.5;
    color: ${props => props.theme.colors.text.primary};
    margin: 0;
    padding: 0;
  }
  
  * {
    box-sizing: border-box;
  }
`;