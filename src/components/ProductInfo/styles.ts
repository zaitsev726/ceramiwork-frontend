// src/components/ProductInfo/styles.ts
import styled from 'styled-components';

export const ProductInfoWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`;

export const ProductInfoHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 40px;
`;

export const ProductInfoTitle = styled.h1`
  font-size: 32px;
  font-weight: bold;
  color: var(--black);
  margin-right: 15px;
`;

export const ProductInfoDivider = styled.div`
  flex: 1;
  height: 1px;
  background-color: var(--grey-medium);
`;

export const ProductInfoContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductInfoImage = styled.div`
  height: 400px;
  background-color: var(--grey-medium);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: var(--shadow);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ProductInfoPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--grey-medium);
  color: var(--grey-dark);
  font-size: 18px;
`;

export const ProductInfoText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ProductInfoSection = styled.div`
  margin-bottom: 30px;
`;

export const ProductInfoSectionTitle = styled.h2`
  font-size: 22px;
  font-weight: bold;
  color: var(--black);
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  
  &:after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: var(--grey-medium);
    margin-left: 15px;
  }
`;

export const ProductInfoParagraph = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: var(--grey-dark);
  margin-bottom: 15px;
`;

export const ProductInfoFeatures = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
`;

export const ProductInfoFeatureCard = styled.div`
  background-color: var(--white);
  border-radius: 8px;
  padding: 20px;
  box-shadow: var(--shadow);
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

export const ProductInfoFeatureTitle = styled.h3`
  font-size: 18px;
  font-weight: bold;
  color: var(--black);
  margin-bottom: 10px;
`;

export const ProductInfoFeatureText = styled.p`
  font-size: 14px;
  color: var(--grey-dark);
`;

export const ProductInfoStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const ProductInfoStat = styled.div`
  background-color: var(--white);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  box-shadow: var(--shadow);
`;

export const ProductInfoStatLabel = styled.div`
  font-size: 14px;
  color: var(--grey-dark);
  margin-bottom: 10px;
`;

export const ProductInfoStatValue = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: var(--primary-green);
`;

export const ProductInfoCTA = styled.div`
  display: flex;
  justify-content: center;
  margin: 40px 0;
`;

export const ProductInfoButton = styled.button`
  padding: 15px 30px;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  border: none;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-green);
  color: var(--white);
  
  &:hover {
    background-color: var(--dark-green);
  }
`;