// src/components/About/Legal/styled.ts

import styled from 'styled-components';

export const LegalContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

export const PageTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 40px;
  text-align: center;
`;

export const TabsContainer = styled.div`
  display: flex;
  border-bottom: 1px solid var(--grey-light);
  margin-bottom: 30px;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Tab = styled.button<{ active: boolean }>`
  padding: 15px 20px;
  background: ${props => props.active ? 'var(--grey-light)' : 'transparent'};
  border: none;
  border-bottom: ${props => props.active ? '3px solid var(--primary-green)' : '3px solid transparent'};
  cursor: pointer;
  font-size: 16px;
  font-weight: ${props => props.active ? '600' : '400'};
  transition: all 0.3s ease;
  
  &:hover {
    background-color: var(--grey-light);
  }
  
  @media (max-width: 768px) {
    text-align: left;
    border-left: ${props => props.active ? '3px solid var(--primary-green)' : '3px solid transparent'};
    border-bottom: none;
  }
`;

export const DocumentContainer = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
`;

export const DocumentTitle = styled.h2`
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 20px;
  color: var(--black);
`;

export const DocumentDate = styled.p`
  font-size: 14px;
  color: var(--grey-dark);
  margin-bottom: 30px;
`;

export const DocumentSection = styled.section`
  margin-bottom: 30px;
`;

export const SectionTitle = styled.h3`
  font-size: 22px;
  font-weight: 500;
  margin-bottom: 15px;
  color: var(--black);
`;

export const Paragraph = styled.p`
  font-size: 16px;
  line-height: 1.8;
  color: var(--grey-dark);
  margin-bottom: 15px;
`;

export const List = styled.ul`
  margin-left: 20px;
  margin-bottom: 20px;
`;

export const ListItem = styled.li`
  font-size: 16px;
  line-height: 1.8;
  color: var(--grey-dark);
  margin-bottom: 10px;
`;

export const TableOfContents = styled.div`
  background-color: var(--grey-lightest);
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
`;

export const TOCTitle = styled.h4`
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 15px;
`;

export const TOCList = styled.ol`
  margin-left: 20px;
`;

export const TOCItem = styled.li`
  font-size: 15px;
  margin-bottom: 8px;
  
  a {
    color: var(--primary-green);
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

export const PrintButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 1px solid var(--grey-medium);
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  margin-left: auto;
  margin-bottom: 20px;
  
  &:hover {
    background-color: var(--grey-light);
  }
`;

export const LastUpdated = styled.div`
  font-size: 14px;
  color: var(--grey-dark);
  margin-top: 40px;
  text-align: right;
`;