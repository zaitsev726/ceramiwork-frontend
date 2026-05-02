// src/components/About/Edms/styles.ts
import styled from 'styled-components';

export const EdmsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

export const EdmsHeader = styled.header`
  text-align: center;
  margin-bottom: 60px;
`;

export const EdmsTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 16px;
  color: #333;
`;

export const EdmsSubtitle = styled.h2`
  font-size: 1.5rem;
  color: #555;
  margin-bottom: 24px;
`;

export const EdmsDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
`;

export const VisualSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 60px;
  gap: 40px;
`;

export const InfoGraphic = styled.div`
  width: 100%;
  height: 300px;
  background-color: #f5f5f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PartnerLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 20px 0;
`;

export const Statistics = styled.div`
  display: flex;
  gap: 40px;
  justify-content: center;
  margin-top: 30px;
`;

export const StatItem = styled.div`
  text-align: center;
`;

export const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: var(--primary-green);
`;

export const StatLabel = styled.div`
  font-size: 1rem;
  color: #666;
`;

export const AdvantagesSection = styled.section`
  margin-bottom: 60px;
`;

export const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 40px;
  text-align: center;
  color: #333;
`;

export const AdvantagesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
`;

export const AdvantageCard = styled.div`
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  //background-color: #e6f3ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`;

export const AdvantageTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 12px;
  text-align: center;
  color: #333;
`;

export const AdvantageText = styled.p`
  font-size: 1rem;
  text-align: center;
  line-height: 1.5;
`;

export const HowItWorksSection = styled.section`
  margin-bottom: 60px;
`;

export const StepsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export const Step = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const StepNumber = styled.div`
  min-width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: var(--primary-green);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
`;

export const StepContent = styled.div`
  flex: 1;
`;

export const StepTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 8px;
  color: #333;
`;

export const StepDescription = styled.p`
  font-size: 1rem;
  line-height: 1.5;
`;

export const StepIllustration = styled.div`
  flex: 1;
  height: 200px;
  background-color: #f5f5f5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const UserCategoriesSection = styled.section`
  margin-bottom: 60px;
`;

export const CategoriesTabs = styled.div`
  display: flex;
  border-bottom: 1px solid #ddd;
  margin-bottom: 30px;
`;

export const CategoryTab = styled.button`
  padding: 12px 24px;
  font-size: 1.1rem;
  background: none;
  border: none;
  border-bottom: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
  
  &.active {
    border-bottom-color: var(--primary-green);
    color: var(--primary-green);
  }
  
  &:hover {
    color: var(--primary-green);
  }
`;

export const CategoryContent = styled.div`
  padding: 20px;
`;

export const FeaturesList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 20px 0;
`;

export const FeatureItem = styled.li`
  padding: 12px 0;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  border-bottom: 1px solid #eee;
  
  &:last-child {
    border-bottom: none;
  }
`;

export const FeatureIcon = styled.div`
  min-width: 24px;
  height: 24px;
  //background-color: #e6f3ff;
  color: var(--primary-green);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const PartnerSection = styled.section`
  display: flex;
  gap: 40px;
  align-items: center;
  padding: 30px;
  background-color: #f9f9f9;
  border-radius: 8px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const PartnerInfo = styled.div`
  flex: 2;
`;

export const PartnerLogoLarge = styled.div`
  flex: 1;
  height: 200px;
  background-color: #fff;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
`;