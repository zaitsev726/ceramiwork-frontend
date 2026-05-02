import styled from "styled-components";
import { container } from "../../../../styles/mixins";

export const HeroSection = styled.section`
    padding: ${props => props.theme.spacing.sm} 0;
    margin: ${props => props.theme.spacing.md} 0;
`;

export const Container = styled.div`
    ${container};
`;

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    align-items: center;

    ${props => props.theme.media.tablet} {
        grid-template-columns: 1fr;
    }
`;

export const ProjectImage = styled.div`
    overflow: hidden;
    border-radius: calc(${props => props.theme.borderRadius.md} + 8px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;

export const Text = styled.div`
  h1 {
    font-size: 48px;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    margin-bottom: ${props => props.theme.spacing.md};
    color: ${props => props.theme.colors.grey_dark};
  }

  p {
    font-size: 18px;
    line-height: 1.6;
    color: ${props => props.theme.colors.text.secondary};
    margin-bottom: ${props => props.theme.spacing.md};
    white-space: pre-wrap;
    word-wrap: break-word;
  }
`;