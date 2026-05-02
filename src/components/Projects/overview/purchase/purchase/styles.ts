import styled from 'styled-components';
import { flexCenter, buttonBaseStyles } from '../../../../../styles/mixins';

export const FormContainer = styled.form`
  ${flexCenter}
  flex-direction: column;
  max-width: 400px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing.lg};
`;

export const FormTitle = styled.h2`
  color: ${props => props.theme.colors.black};
  font-family: ${props => props.theme.typography.fontFamily};
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  margin-bottom: ${props => props.theme.spacing.md};
`;

export const FormGroup = styled.div`
  width: 100%;
  margin-bottom: ${props => props.theme.spacing.md};
`;

export const Label = styled.label`
  display: block;
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  margin-bottom: ${props => props.theme.spacing.xs};
  color: ${props => props.theme.colors.text.primary};
`;

export const Input = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  font-size: ${props => props.theme.typography.fontSize.md};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.sm};
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary_green};
    box-shadow: 0 0 0 2px ${props => props.theme.colors.light_green};
  }
`;

export const ErrorMessage = styled.span`
  color: ${props => props.theme.colors.error};
  font-size: ${props => props.theme.typography.fontSize.sm};
  margin-top: ${props => props.theme.spacing.xs};
  display: block;
`;

export const SubmitButton = styled.button`
  ${buttonBaseStyles}
  width: 100%;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  background-color: ${props => props.theme.colors.primary_green};
  color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.sm};
  font-size: ${props => props.theme.typography.fontSize.md};
  
  &:hover {
    background-color: ${props => props.theme.colors.dark_green};
  }
  
  &:disabled {
    background-color: ${props => props.theme.colors.grey_medium};
    cursor: not-allowed;
  }
`;

export const FormattedAmount = styled.div`
  color: ${props => props.theme.colors.text.secondary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  margin-top: ${props => props.theme.spacing.xs};
`;