// src/components/Contacts/styled.ts

import styled from 'styled-components';

export const ContactsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

export const PageTitle = styled.h1`
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 40px;
`;

export const ContactSection = styled.section`
  margin-bottom: 60px;
`;

export const TopSectionsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const TopSection = styled.div`
  flex: 1;
  min-width: 250px;
`;

export const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 30px;
`;

export const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
    a {
        color: var(--primary-green);
        text-decoration: none;
    
        &:hover {
            text-decoration: underline;
        }
    }
`;

export const WorkHoursContainer = styled.div`
  background-color: #f8f8f8;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
`;

export const SocialLinksContainer = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;
`;

export const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f0f0f0;
  border-radius: 50%;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #e0e0e0;
  }
`;

export const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: 8px;
  overflow: hidden;
  margin-top: 20px;
`;

export const Address = styled.p`
  font-size: 18px;
  margin-bottom: 20px;
`;