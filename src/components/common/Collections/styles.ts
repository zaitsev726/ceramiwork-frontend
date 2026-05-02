import styled from 'styled-components';

interface GridProps {
    columns?: number;
    gap?: number;
    minItemWidth?: number;
}

export const ResponsiveGrid = styled.div<GridProps>`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(${props => props.minItemWidth || 300}px, 1fr)
  );
  grid-gap: ${props => props.gap || 20}px;
  width: 100%;
  max-width: 100%;
  padding: 20px;
  
  @media screen and (max-width: 768px) {
    grid-gap: ${props => Math.max(10, (props.gap || 20) - 5)}px;
    padding: 10px;
  }
  
  @media screen and (max-width: 480px) {
    grid-gap: ${props => Math.max(8, (props.gap || 20) - 10)}px;
    padding: 8px;
  }
`;

export const BaseGridItem = styled.div`
  width: 100%;
  min-width: 0; /* Предотвращает выход за пределы контейнера */
  display: flex;
  flex-direction: column;
`;

export const GridItem = styled(BaseGridItem)`
    background-color: var(--white);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 20px var(--shadow);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
    
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
  }
`;

// Для специального элемента "Добавить" с иконкой "+"
export const AddGridItem = styled(BaseGridItem)`
    background-color: var(--white);
    border-radius: 12px;
    border: 2px dashed var(--medium-grey);
    min-height: 220px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        border-color: var(--primary-green);
        background-color: var(--light-grey);
    }

    svg {
        width: 40px;
        height: 40px;
        color: var(--medium-grey);
        transition: color 0.3s ease;
    }

    &:hover svg {
        color: var(--primary-green);
    }
`;