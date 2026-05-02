import styled from 'styled-components';
import { Dialog } from 'primereact/dialog';
import { card, flexCenter, truncate } from '../../../../styles/mixins';


export const StyledDialog = styled(Dialog)`
  .p-dialog-header {
    background: ${props => props.theme.colors.white};
  }
  
  .p-dialog-content {
    padding: 0;
    background: ${props => props.theme.colors.background};
  }
`;

export const Content = styled.div`
  padding: ${props => props.theme.spacing.lg};
`;

export const ShareInfo = styled.div`
  ${card}
  margin-bottom: ${props => props.theme.spacing.md};
`;

export const ShareDetails = styled.div`
  display: flex;
  justify-content: space-between;
  
  ${props => props.theme.media.tablet} {
    flex-direction: column;
  }
`;

export const ShareDetail = styled.div`
  flex: 1;
`;

export const ShareTitle = styled.div`
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  margin-bottom: ${props => props.theme.spacing.xs};
  ${truncate}
`;

export const SharePrice = styled.div`
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.primary_green};
  margin-top: ${props => props.theme.spacing.sm};
`;

export const FeesIncluded = styled.div`
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.secondary};
`;

export const CustomerType = styled.div`
  margin-bottom: ${props => props.theme.spacing.lg};
`;

export const TypeTitle = styled.div`
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

export const TypeOptions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  
  ${props => props.theme.media.tablet} {
    flex-direction: column;
  }
`;

export const TypeOption = styled.div<{ isSelected: boolean }>`
  ${card}
  flex: 1;
  cursor: pointer;
  border: 1px solid ${props => props.isSelected
    ? props.theme.colors.primary_green
    : props.theme.colors.border};
  transition: ${props => props.theme.transition.base};
  
  &:hover {
    border-color: ${props => props.theme.colors.primary_green};
  }
`;

export const TypeOptionTitle = styled.div`
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  display: flex;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.xs};
`;

export const RadioCustom = styled.span<{ isSelected: boolean }>`
  width: 16px;
  height: 16px;
  border-radius: ${props => props.theme.borderRadius.circle};
  border: 2px solid ${props => props.isSelected
    ? props.theme.colors.primary_green
    : props.theme.colors.grey_dark};
  margin-right: ${props => props.theme.spacing.xs};
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: ${props => props.theme.borderRadius.circle};
    background: ${props => props.isSelected ? props.theme.colors.primary_green : 'transparent'};
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
`;

export const TypeOptionDesc = styled.div`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.secondary};
`;

export const AgreementPreview = styled.div`
  margin-bottom: ${props => props.theme.spacing.lg};
`;

export const PreviewTabs = styled.div`
  display: flex;
  border-bottom: 1px solid ${props => props.theme.colors.border};
  margin-bottom: ${props => props.theme.spacing.md};
`;

export const PreviewTab = styled.div<{ isActive: boolean }>`
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  cursor: pointer;
  border-bottom: 2px solid ${props => props.isActive
    ? props.theme.colors.primary_green
    : 'transparent'};
  font-weight: ${props => props.isActive
    ? props.theme.typography.fontWeight.medium
    : props.theme.typography.fontWeight.regular};
`;

export const PreviewContainer = styled.div`
  height: 300px;
  overflow-y: auto;
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.md};
  margin-bottom: ${props => props.theme.spacing.md};
`;

export const DownloadIcon = styled.svg`
  width: 18px;
  height: 18px;
  margin-right: ${props => props.theme.spacing.xs};
`;

export const Footer = styled.div`
  ${flexCenter}
  justify-content: space-between;
  padding: ${props => props.theme.spacing.md};
  border-top: 1px solid ${props => props.theme.colors.border};
  background: ${props => props.theme.colors.white};
  
  ${props => props.theme.media.tablet} {
    flex-direction: column;
    gap: ${props => props.theme.spacing.md};
  }
`;

export const TotalPrice = styled.div`
  font-size: ${props => props.theme.typography.fontSize.md};
`;

export const PriceValue = styled.span`
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.primary_green};
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
`;