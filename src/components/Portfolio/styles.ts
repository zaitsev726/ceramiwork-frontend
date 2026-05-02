import styled from 'styled-components';
import { card, flexCenter, container } from '../../styles/mixins';

export const PortfolioWrapper = styled.div`
  padding: ${props => props.theme.spacing.md};
  background-color: ${props => props.theme.colors.grey_light};
  min-height: 100vh;
`;

export const PortfolioContainer = styled.div`
  ${container};
`;

export const PortfolioTitle = styled.h1`
  margin-bottom: ${props => props.theme.spacing.md};
  font-size: 28px;
  color: ${props => props.theme.colors.black};
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.xl};
`;

export const StatCard = styled.div`
  ${card};
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

export const StatTitle = styled.div`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.grey_dark};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

export const StatValue = styled.div`
  font-size: 24px;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.primary_green};
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  margin: 40px 0 ${props => props.theme.spacing.md} 0;
`;

export const SectionTitle = styled.h2`
  font-size: 22px;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.black};
  margin-right: 15px;
`;

export const SectionDivider = styled.div`
  flex: 1;
  height: 1px;
  background-color: ${props => props.theme.colors.grey_medium};
`;

export const ShareCard = styled.div`
    cursor: pointer;
    ${card}
`;

export const ShareImage = styled.div`
  height: 160px;
  background-color: ${props => props.theme.colors.grey_medium};
  position: relative;
  overflow: hidden;
`;

export const ShareImageContent = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ShareImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background-color: ${props => props.theme.colors.grey_medium};
  ${flexCenter};
`;

export const ShareId = styled.div`
  position: absolute;
  top: ${props => props.theme.spacing.sm};
  right: ${props => props.theme.spacing.sm};
  background-color: rgba(137, 165, 30, 0.9);
  color: ${props => props.theme.colors.white};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.sm};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  font-size: ${props => props.theme.typography.fontSize.sm};
`;

export const ShareDetails = styled.div`
  padding: ${props => props.theme.spacing.md};
`;

export const ShareTitle = styled.h3`
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  margin-bottom: 15px;
  color: ${props => props.theme.colors.black};
`;

export const ShareInfo = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
`;

export const InfoItem = styled.div`
  text-align: center;
  flex: 1;
`;

export const InfoLabel = styled.div`
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.grey_dark};
`;

export const InfoValue = styled.div`
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.black};
`;

export const StatusTag = styled.div<{ isCompleted: boolean }>`
  display: inline-block;
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.sm};
  font-size: ${props => props.theme.typography.fontSize.xs};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  margin-bottom: 15px;
  
  ${props => props.isCompleted ? `
    background-color: ${props.theme.colors.light_green};
    color: ${props.theme.colors.dark_green};
  ` : `
    background-color: #FFF3CD;
    color: #856404;
  `}
`;

export const CardActions = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${props => props.theme.spacing.sm};
`;

export const ButtonBase = styled.button`
  padding: ${props => props.theme.spacing.sm} 15px;
  border-radius: ${props => props.theme.borderRadius.sm};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  cursor: pointer;
  border: none;
  transition: background-color ${props => props.theme.transition.base};
  ${flexCenter};
`;

export const PrimaryButton = styled(ButtonBase)`
  background-color: ${props => props.theme.colors.primary_green};
  color: ${props => props.theme.colors.white};
  flex: 1;
  
  &:hover {
    background-color: ${props => props.theme.colors.dark_green};
  }
`;

export const SecondaryButton = styled(ButtonBase)`
  background-color: ${props => props.theme.colors.grey_light};
  color: ${props => props.theme.colors.grey_dark};
  border: 1px solid ${props => props.theme.colors.grey_medium};
  
  &:hover {
    background-color: ${props => props.theme.colors.grey_medium};
  }
`;

export const Modal = styled.div`
  max-width: 800px !important;
  width: 90% !important;
`;

export const ModalContent = styled.div`
  padding: ${props => props.theme.spacing.md};
`;

export const ModalDivider = styled.div`
  height: 1px;
  background-color: ${props => props.theme.colors.grey_medium};
  margin: 0 -${props => props.theme.spacing.md} ${props => props.theme.spacing.md} -${props => props.theme.spacing.md};
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${props => props.theme.spacing.sm};
  margin-top: ${props => props.theme.spacing.md};
  padding-top: ${props => props.theme.spacing.md};
  border-top: 1px solid ${props => props.theme.colors.grey_medium};
`;

// Медиа-запросы
export const mediaStyles = {
    tablet: `
    @media (max-width: 768px) {
      ${StatsGrid} {
        grid-template-columns: 1fr 1fr;
      }
    }
  `
};