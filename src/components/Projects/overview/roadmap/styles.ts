import styled from "styled-components";
import { flexCenter } from "../../../../styles/mixins";

export const Section = styled.section`
    margin: ${props => props.theme.spacing.md} 0;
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

export const Timeline = styled.div`
    position: relative;
    padding: ${props => props.theme.spacing.lg} 0 ${props => props.theme.spacing.lg} 50px;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        left: 15px;
        width: 2px;
        background-color: ${props => props.theme.colors.primary_green};
    }
`;

export const Step = styled.div<{ completed?: boolean }>`
    position: relative;
    margin-bottom: 30px;
    padding-bottom: ${props => props.theme.spacing.md};

    &::before {
        content: '';
        position: absolute;
        left: -50px;
        top: 0;
        width: 30px;
        height: 30px;
        border-radius: ${props => props.theme.borderRadius.circle};
        background-color: ${props => props.completed
                ? props.theme.colors.primary_green
                : props.theme.colors.light_green};
        border: 2px solid ${props => props.theme.colors.primary_green};
        z-index: 1;
    }
`;

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1fr 200px;
    gap: 25px;
    align-items: center;

    ${props => props.theme.media.tablet} {
        grid-template-columns: 1fr;
    }
`;

export const Text = styled.div`
    order: 1;
`;

export const Image = styled.div`
    order: 2;
    cursor: pointer;

    img {
        width: 100%;
        height: 130px;
        object-fit: cover;
        border-radius: calc(${props => props.theme.borderRadius.md} - 8px);
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        transition: transform ${props => props.theme.transition.base};

        &:hover {
            transform: scale(1.05);
        }
    }

    ${props => props.theme.media.tablet} {
        order: 1;
        margin-bottom: ${props => props.theme.spacing.md};
    }
`;

export const Date = styled.div`
    font-size: 18px;
    font-weight: ${props => props.theme.typography.fontWeight.medium};
    color: ${props => props.theme.colors.primary_green};
    margin-bottom: 5px;
`;

export const StepTitle = styled.h3`
    font-size: ${props => props.theme.typography.fontSize.lg};
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    margin-bottom: 10px;
    color: ${props => props.theme.colors.grey_dark};
`;

export const ModalImage = styled.div`
    ${flexCenter};

    img {
        max-width: 90%;
        max-height: 80vh;
        object-fit: contain;
    }
`;