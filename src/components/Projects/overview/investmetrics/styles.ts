import styled from "styled-components";
import { card } from "../../../../styles/mixins";

export const InvestmentBlock = styled.div`
    background-color: ${props => props.theme.colors.grey_light};
    padding: ${props => props.theme.spacing.lg};
    border-radius: calc(${props => props.theme.borderRadius.md} + 8px);
    margin: ${props => props.theme.spacing.md} 0;
`;

export const InvestHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${props => props.theme.spacing.md};
`;

export const MetricCard = styled.div`
    ${card};
    text-align: center;
`;

export const MetricLabel = styled.div`
    font-size: ${props => props.theme.typography.fontSize.sm};
    color: ${props => props.theme.colors.grey_dark};
    text-transform: uppercase;
    letter-spacing: 1px;
`;

export const MetricValue = styled.div`
    font-size: ${props => props.theme.typography.fontSize.lg};
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.primary_green};
    margin: ${props => props.theme.spacing.sm} 0;
`;

export const MetricDescription = styled.div`
    font-size: ${props => props.theme.typography.fontSize.xs};
    color: ${props => props.theme.colors.grey_dark};
`;