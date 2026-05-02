import styled from "styled-components";
import { flexCenter, card, container } from "../../../../styles/mixins";

export const Section = styled.section`
  padding: ${props => props.theme.spacing.lg};
  margin: ${props => props.theme.spacing.md} 0;
  background-color: ${props => props.theme.colors.white};
  border-radius: calc(${props => props.theme.borderRadius.lg} + 8px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
`;

export const Container = styled.div`
  ${container}
`;

export const Title = styled.h2`
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  margin: 0 0 ${props => props.theme.spacing.md};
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

export const AddItemButton = styled.button`
  ${flexCenter}
  gap: ${props => props.theme.spacing.sm};
  color: ${props => props.theme.colors.primary_green};
  background: none;
  border: none;
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  cursor: pointer;
  padding: ${props => props.theme.spacing.sm} 0;
  margin-bottom: ${props => props.theme.spacing.md};

  &:hover {
    text-decoration: underline;
  }
`;

export const ItemsContainer = styled.div`
  margin-top: ${props => props.theme.spacing.md};
`;

export const ItemActions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
`;

export const ItemAction = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity ${props => props.theme.transition.base};
  font-size: ${props => props.theme.typography.fontSize.md};

  &:hover {
    opacity: 1;
  }
`;

export const DeleteAction = styled(ItemAction)`
  color: #e53935;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: ${props => props.theme.spacing.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: ${props => props.theme.colors.text.secondary};
`;

export const Input = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  border: 1px solid ${props => props.theme.colors.grey_medium};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.md};
  transition: border ${props => props.theme.transition.base}, box-shadow ${props => props.theme.transition.base};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary_green};
    box-shadow: 0 0 0 2px rgba(137, 165, 30, 0.2);
  }
`;

export const StatusToggle = styled.div`
  display: flex;
  align-items: center;
  margin-top: 15px;
`;

export const Toggle = styled.label`
  position: relative;
  display: inline-block;
  width: 50px;
  height: 26px;
`;

export const ToggleInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;
`;

export const Slider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${props => props.theme.colors.grey_medium};
  transition: ${props => props.theme.transition.base};
  border-radius: ${props => props.theme.borderRadius.lg};

  &:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 4px;
    bottom: 4px;
    background-color: ${props => props.theme.colors.white};
    transition: ${props => props.theme.transition.base};
    border-radius: ${props => props.theme.borderRadius.circle};
  }

  ${ToggleInput}:checked + & {
    background-color: ${props => props.theme.colors.primary_green};
  }

  ${ToggleInput}:checked + &:before {
    transform: translateX(24px);
  }
`;

export const ToggleLabel = styled.span`
  margin-left: 10px;
  font-weight: 500;
`;

export const StatusBadge = styled.span<{ completed: boolean }>`
  display: inline-block;
  padding: 4px 12px;
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.xs};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  margin-left: ${props => props.theme.spacing.sm};
  background-color: ${props => props.completed
      ? props.theme.colors.light_green
      : props.theme.colors.grey_medium};
  color: ${props => props.completed
      ? props.theme.colors.dark_green
      : props.theme.colors.grey_dark};
`;

export const FormLayout = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
`;

export const RightColumn = styled.div`
  height: 100%; // вместо height: 100%
  display: flex;
  flex-direction: column;
`;

export const FormRow = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  cursor: pointer;
`;

export const ToggleButton = styled.button`
  background: none;
  border: none;
  font-size: ${props => props.theme.typography.fontSize.lg};
  cursor: pointer;
  color: ${props => props.theme.colors.grey_dark};
  transition: transform ${props => props.theme.transition.base};

  &.collapsed {
    transform: rotate(-90deg);
  }
`;

export const CollapsibleContent = styled.div<{ isVisible: boolean }>`
  max-height: ${props => props.isVisible ? '5000px' : '0'};
  overflow: hidden;
  transition: max-height 0.5s ease;
`;