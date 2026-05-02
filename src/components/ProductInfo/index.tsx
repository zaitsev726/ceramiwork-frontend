// src/components/ProductInfo/index.tsx
import { FC } from 'react';
import * as S from './styles';

export const ProductInfoPage: FC = () => {
    return (
        <S.ProductInfoWrapper>
            <S.ProductInfoHeader>
                <S.ProductInfoTitle>О продукте</S.ProductInfoTitle>
                <S.ProductInfoDivider />
            </S.ProductInfoHeader>

            <S.ProductInfoContent>
                <S.ProductInfoImage>
                    <S.ProductInfoPlaceholder>
                        {/* Здесь будет изображение продукта */}
                    </S.ProductInfoPlaceholder>
                </S.ProductInfoImage>

                <S.ProductInfoText>
                    <S.ProductInfoParagraph>
                        {/* Краткое описание продукта */}
                    </S.ProductInfoParagraph>

                    <S.ProductInfoParagraph>
                        {/* Основные преимущества продукта */}
                    </S.ProductInfoParagraph>

                    <S.ProductInfoStats>
                        <S.ProductInfoStat>
                            <S.ProductInfoStatLabel>Доходность</S.ProductInfoStatLabel>
                            <S.ProductInfoStatValue>15%</S.ProductInfoStatValue>
                        </S.ProductInfoStat>

                        <S.ProductInfoStat>
                            <S.ProductInfoStatLabel>Период</S.ProductInfoStatLabel>
                            <S.ProductInfoStatValue>2 года</S.ProductInfoStatValue>
                        </S.ProductInfoStat>

                        <S.ProductInfoStat>
                            <S.ProductInfoStatLabel>Стоимость</S.ProductInfoStatLabel>
                            <S.ProductInfoStatValue>10М ₽</S.ProductInfoStatValue>
                        </S.ProductInfoStat>
                    </S.ProductInfoStats>
                </S.ProductInfoText>
            </S.ProductInfoContent>

            <S.ProductInfoSection>
                <S.ProductInfoSectionTitle>Преимущества</S.ProductInfoSectionTitle>
                <S.ProductInfoFeatures>
                    <S.ProductInfoFeatureCard>
                        <S.ProductInfoFeatureTitle>Преимущество 1</S.ProductInfoFeatureTitle>
                        <S.ProductInfoFeatureText>
                            {/* Описание преимущества 1 */}
                        </S.ProductInfoFeatureText>
                    </S.ProductInfoFeatureCard>

                    <S.ProductInfoFeatureCard>
                        <S.ProductInfoFeatureTitle>Преимущество 2</S.ProductInfoFeatureTitle>
                        <S.ProductInfoFeatureText>
                            {/* Описание преимущества 2 */}
                        </S.ProductInfoFeatureText>
                    </S.ProductInfoFeatureCard>

                    <S.ProductInfoFeatureCard>
                        <S.ProductInfoFeatureTitle>Преимущество 3</S.ProductInfoFeatureTitle>
                        <S.ProductInfoFeatureText>
                            {/* Описание преимущества 3 */}
                        </S.ProductInfoFeatureText>
                    </S.ProductInfoFeatureCard>
                </S.ProductInfoFeatures>
            </S.ProductInfoSection>

            <S.ProductInfoSection>
                <S.ProductInfoSectionTitle>Подробная информация</S.ProductInfoSectionTitle>
                <S.ProductInfoParagraph>
                    {/* Детальное описание продукта, раздел 1 */}
                </S.ProductInfoParagraph>

                <S.ProductInfoParagraph>
                    {/* Детальное описание продукта, раздел 2 */}
                </S.ProductInfoParagraph>

                <S.ProductInfoParagraph>
                    {/* Детальное описание продукта, раздел 3 */}
                </S.ProductInfoParagraph>
            </S.ProductInfoSection>

            <S.ProductInfoSection>
                <S.ProductInfoSectionTitle>Как начать</S.ProductInfoSectionTitle>
                <S.ProductInfoParagraph>
                    {/* Описание процесса работы с продуктом */}
                </S.ProductInfoParagraph>
            </S.ProductInfoSection>

            <S.ProductInfoCTA>
                <S.ProductInfoButton>Узнать больше</S.ProductInfoButton>
            </S.ProductInfoCTA>
        </S.ProductInfoWrapper>
    );
};