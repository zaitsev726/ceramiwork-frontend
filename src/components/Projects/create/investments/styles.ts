import styled from "styled-components";
import { truncate } from "../../../../styles/mixins";
import { Theme } from "../../../../styles/theme";

export const FormRow = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-bottom: 20px;

    ${props => props.theme.media.tablet} {
        grid-template-columns: 1fr;
        gap: 15px;
    }
`;

export const FormGroup = styled.div`
    margin-bottom: ${props => props.theme.spacing.lg};
`;

export const Label = styled.label`
    display: block;
    margin-bottom: ${props => props.theme.spacing.sm};
    font-weight: ${props => props.theme.typography.fontWeight.medium};
    color: ${props => props.theme.colors.grey_dark};
`;

export const Input = styled.input`
    width: 100%;
    padding: 12px 15px;
    border: 1px solid ${props => props.theme.colors.grey_medium};
    border-radius: ${props => props.theme.borderRadius.md};
    font-size: ${props => props.theme.typography.fontSize.md};
    transition: border ${props => props.theme.transition.base},
    box-shadow ${props => props.theme.transition.base};

    &:focus {
        outline: none;
        border-color: ${props => props.theme.colors.primary_green};
        box-shadow: 0 0 0 2px rgba(137, 165, 30, 0.2);
    }
`;

export const ErrorMessage = styled.span`
    color: ${props => props.theme.colors.error};
    font-size: ${props => props.theme.typography.fontSize.xs};
    margin-top: ${props => props.theme.spacing.xs};
    display: block;
`;