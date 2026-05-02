import styled from "styled-components";
import {card, flexCenter, truncate} from "../../../../styles/mixins";

export const GalleryContainer = styled.div`
    margin-top: ${props => props.theme.spacing.lg};
`;

export const ImagesGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: ${props => props.theme.spacing.md};
    margin-top: ${props => props.theme.spacing.md};
    min-height: 200px; 
`;

export const ImageCard = styled.div<{ isDragging?: boolean }>`
    position: relative;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    overflow: hidden;
    box-shadow: ${({ theme, isDragging }) =>
    isDragging
        ? `0 5px 15px rgba(0, 0, 0, 0.3)`
        : '0 2px 8px rgba(0, 0, 0, 0.1)'};
    background-color: ${({ theme }) => theme.colors.grey_light};
    //transform: ${({ isDragging }) => isDragging ? 'scale(1.02)' : 'scale(1)'};
    //transition: ${({ theme }) => `transform ${theme.transition.base}, box-shadow ${theme.transition.base}`};
    ${card}
`;
export const AddImageCard = styled(ImageCard)`
    ${flexCenter}
    border: 2px dashed ${props => props.theme.colors.grey_medium};
    cursor: pointer;
    transition: all ${props => props.theme.transition.base};

    &:hover {
        border-color: ${props => props.theme.colors.primary_green};
        background-color: rgba(137, 165, 30, 0.05);
    }
`;

export const AddImageIcon = styled.div`
    font-size: ${props => props.theme.typography.fontSize.lg};
    color: ${props => props.theme.colors.grey_medium};
`;

export const DeleteButton = styled.button`
    position: absolute;
    top: ${props => props.theme.spacing.sm};
    right: ${props => props.theme.spacing.sm};
    width: 24px;
    height: 24px;
    border-radius: ${props => props.theme.borderRadius.circle};
    background-color: rgba(229, 57, 53, 0.8);
    color: ${props => props.theme.colors.white};
    border: none;
    ${flexCenter}
    cursor: pointer;
    opacity: 0;
    transition: opacity ${props => props.theme.transition.base};

    ${ImageCard}:hover & {
        opacity: 1;
    }
`;

export const MainButton = styled.button`
    position: absolute;
    bottom: ${props => props.theme.spacing.sm};
    right: ${props => props.theme.spacing.sm};
    padding: 4px ${props => props.theme.spacing.sm};
    border-radius: ${props => props.theme.borderRadius.sm};
    background-color: ${props => props.disabled ? props.theme.colors.primary_green : 'rgba(0, 0, 0, 0.7)'};
    color: ${props => props.theme.colors.white};
    border: none;
    font-size: ${props => props.theme.typography.fontSize.xs};
    cursor: ${props => props.disabled ? 'default' : 'pointer'};
    transition: all ${props => props.theme.transition.base};

    &:hover {
        background-color: ${props => props.disabled ? props.theme.colors.primary_green : 'rgba(0, 0, 0, 0.9)'};
    }
`;

export const ImageWrapper = styled.div`
    width: 100%;
    height: 100%;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;

export const Label = styled.label`
    display: block;
    margin-bottom: ${props => props.theme.spacing.md};
    font-weight: ${props => props.theme.typography.fontWeight.medium};
    color: ${props => props.theme.colors.grey_dark};
`;

export const MainImageLabel = styled.div`
    margin-bottom: ${props => props.theme.spacing.sm};
    color: ${props => props.theme.colors.secondary};
    font-size: ${props => props.theme.typography.fontSize.sm};
    ${truncate}
`;
export const DragHandle = styled.div`
  position: absolute;
  top: ${({ theme }) => theme.spacing.sm};
  left: ${({ theme }) => theme.spacing.sm};
  width: 24px;
  height: 24px;
  border-radius: ${({ theme }) => theme.borderRadius.circle};
  background-color: rgba(0, 0, 0, 0.5);
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  opacity: 0;
  transition: opacity ${({ theme }) => theme.transition.base};

  ${ImageCard}:hover & {
    opacity: 1;
  }
  
  &:active {
    cursor: grabbing;
  }
`;
