import styled from "styled-components";
import { container, card } from "../../../../../styles/mixins";

export const Section = styled.section`
    padding: ${props => props.theme.spacing.lg} 0;
    margin: ${props => props.theme.spacing.md} 0;
`;

export const Container = styled.div`
    ${container};
`;

export const Title = styled.h2`
    font-size: 32px;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    margin: ${props => props.theme.spacing.lg} 0 ${props => props.theme.spacing.lg};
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
        background-color: ${props => props.theme.colors.primary_green};
    }
`;

export const InvestProgress = styled.div`
    ${card};
    margin-bottom: ${props => props.theme.spacing.lg};
    border-radius: calc(${props => props.theme.borderRadius.md} + 8px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
    position: relative;
    padding-top: 30px; /* Добавлено отступ для размещения меток */
`;

export const ProgressBar = styled.div`
    width: 100%;
    height: 8px;
    background-color: ${props => props.theme.colors.grey_medium};
    border-radius: ${props => props.theme.borderRadius.sm};
    position: relative;
`;

export const ProgressStart = styled.div`
    position: absolute;
    left: 0;
    top: -20px;
    font-size: ${props => props.theme.typography.fontSize.sm};
    color: ${props => props.theme.colors.grey_dark};
`;

export const ProgressEnd = styled.div`
    position: absolute;
    right: 0;
    top: -20px;
    font-size: ${props => props.theme.typography.fontSize.sm};
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.primary_green};
`;

export const ProgressFill = styled.div<{ percentage: number }>`
    width: ${props => props.percentage}%;
    height: 100%;
    background-color: ${props => props.theme.colors.primary_green};
    border-radius: ${props => props.theme.borderRadius.sm};
`;