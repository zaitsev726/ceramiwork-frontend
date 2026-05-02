import styled from 'styled-components';
import { flexCenter, buttonBaseStyles } from '../../../styles/mixins';

export const GalleryContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

export const MainImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: ${props => props.theme.borderRadius.md};
  overflow: hidden;
  cursor: pointer;
`;

export const MainImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ArrowButton = styled.button<{ direction: 'left' | 'right' }>`
  ${buttonBaseStyles}
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => props.direction === 'left' ? 'left: 12px;' : 'right: 12px;'}
  width: 40px;
  height: 40px;
  border-radius: ${props => props.theme.borderRadius.circle};
  background-color: rgba(255, 255, 255, 0.7);
  z-index: 2;

  svg {
    transform: ${props => props.direction === 'left' ? 'rotate(0deg)' : 'rotate(180deg)'};
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.9);
  }
`;

export const ThumbnailsContainer = styled.div`
  position: relative;
  width: 100%;
  height: 80px;
  display: flex;
  align-items: center;
`;

export const ThumbnailsWrapper = styled.div`
  width: 100%;
  overflow-x: hidden;
  padding: 0 40px;
`;

export const ThumbnailsScroll = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  transition: transform ${props => props.theme.transition.base};
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Thumbnail = styled.div<{ active: boolean }>`
  flex: 0 0 64px;
  width: 64px;
  height: 64px;
  border-radius: ${props => props.theme.borderRadius.sm};
  overflow: hidden;
  cursor: pointer;
  opacity: ${props => props.active ? 1 : 0.6};
  border: ${props => props.active ? `2px solid ${props.theme.colors.primary_green}` : 'none'};
  transition: opacity ${props => props.theme.transition.base}, transform ${props => props.theme.transition.base};

  &:hover {
    opacity: 1;
    transform: scale(1.05);
  }
`;

export const ThumbnailImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ThumbnailArrow = styled.button<{ direction: 'left' | 'right' }>`
  ${buttonBaseStyles}
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => props.direction === 'left' ? 'left: 0;' : 'right: 0;'}
  width: 32px;
  height: 32px;
  border-radius: ${props => props.theme.borderRadius.circle};
  background-color: rgba(var(--dark-grey-rgb), 0.1);
  z-index: 2;

  svg {
    transform: ${props => props.direction === 'left' ? 'rotate(0deg)' : 'rotate(180deg)'};
  }

  &:hover {
    background-color: rgba(var(--dark-grey-rgb), 0.2);
  }
`;

// Стили для модального окна
export const ModalContent = styled.div`
  ${flexCenter}
  position: relative;
  width: 100%;
  height: 100%;
  flex-direction: column;
`;

export const ModalImage = styled.div`
  max-width: 90%;
  max-height: 80vh;

  img {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
    border-radius: ${props => props.theme.borderRadius.md};
  }
`;

export const ModalNavButton = styled(ArrowButton)`
  background-color: rgba(var(--dark-grey-rgb), 0.3);
  width: 50px;
  height: 50px;
  z-index: 1100;

  &:hover {
    background-color: rgba(var(--dark-grey-rgb), 0.6);
  }
`;

export const ImageCounter = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: rgba(var(--dark-grey-rgb), 0.5);
  color: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.md};
  border-radius: 15px;
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
`;