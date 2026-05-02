import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {routesPath} from "../../../../../routes";
import styled from 'styled-components';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import {
    RiCloseLine,
    RiBuilding2Line,
    RiUserLine,
    RiMoneyDollarCircleLine,
    RiFileTextLine
} from 'react-icons/ri';
import {ActiveButton} from "../../../../common/Buttons/styles";
import {useGetProjectDetailsQuery} from "../../../../../store/projects/root/api";
import {QueryHandler} from "../../../../common/DataQuery";
import {useAppSelector} from "../../../../../store";
import {useGetSharesStatisticsQuery} from "../../../../../store/projects/shares/api";
import {useGetInvestmentCharacteristicsQuery} from "../../../../../store/projects/investmentscharacteristics/api";
import {useGetProjectInvestmentDocumentTemplatesQuery} from "../../../../../store/projects/shares/files/api"
import {QueryMerger} from "../../../../common/DataQuery/QueryMerger";
import {InvestmentParticipationType,} from "../../../../../store/projects/shares/files/types";
import {IInvestmentSharesStatistic} from "../../../../../store/projects/shares/types";
import {IInvestmentCharacteristics} from "../../../../../store/projects/investmentscharacteristics/types";
import {IFileInfoPreview} from "../../../../../store/files/types";
import {DocumentViewer} from "../../../../DocxViewer/DocumentViewer";
import { FileByIdViewer } from '../../../../common/File/FileByIdViewer';
import { FileByIdContent } from '../../../../common/File/FileByIdContent';

// Типы данных
export interface SharePurchaseFormData {
    amount: number;
    buyerType: InvestmentParticipationType;
}

const ModalBody = styled.div`
  padding: ${props => props.theme.spacing.lg};
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: ${props => props.theme.spacing.lg};
  max-height: calc(90vh - 180px);
  overflow-y: auto;
  
  ${props => props.theme.media.tablet} {
    grid-template-columns: 1fr;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const SectionTitle = styled.label`
  display: block;
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text.secondary};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const BuyerTypeGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing.sm};
`;

const BuyerTypeButton = styled.button<{ isActive?: boolean }>`
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  border: 2px solid ${props => props.isActive
    ? props.theme.colors.primary_green
    : props.theme.colors.grey_medium};
  background: ${props => props.isActive
    ? props.theme.colors.light_green
    : props.theme.colors.white};
  color: ${props => props.isActive
    ? props.theme.colors.dark_green
    : props.theme.colors.grey_dark};
  cursor: pointer;
  transition: all ${props => props.theme.transition.base};
  text-align: center;
  
  &:hover {
    border-color: ${props => props.isActive
    ? props.theme.colors.dark_green
    : props.theme.colors.grey_dark};
  }
`;

const BuyerTypeIcon = styled.span`
  margin: 0 auto ${props => props.theme.spacing.xs};
  display: flex;
  justify-content: center;
`;

const InvestmentOverview = styled.div`
  background-color: ${props => props.theme.colors.grey_light};
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.md};
`;

const OverviewTitle = styled.h3`
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
`;

const OverviewDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.xs};
  font-size: ${props => props.theme.typography.fontSize.sm};
`;

const DetailRow = styled.div<{ isTotal?: boolean }>`
  display: flex;
  justify-content: space-between;
  ${props => props.isTotal && `
    border-top: 1px solid ${props.theme.colors.grey_medium};
    padding-top: ${props.theme.spacing.xs};
  `}
`;

const DetailLabel = styled.span<{ isTotal?: boolean }>`
  color: ${props => props.isTotal
    ? props.theme.colors.text.primary
    : props.theme.colors.text.secondary};
  font-weight: ${props => props.isTotal
    ? props.theme.typography.fontWeight.bold
    : props.theme.typography.fontWeight.regular};
`;

const DetailValue = styled.span<{ isTotal?: boolean }>`
  font-weight: ${props => props.isTotal
    ? props.theme.typography.fontWeight.bold
    : props.theme.typography.fontWeight.medium};
  color: ${props => props.isTotal
    ? props.theme.colors.primary_green
    : props.theme.colors.text.primary};
`;

const ProgressBar = styled.div`
  margin-top: ${props => props.theme.spacing.sm};
`;

const ProgressBg = styled.div`
  background-color: ${props => props.theme.colors.grey_medium};
  border-radius: 9999px;
  height: 8px;
`;

const ProgressFill = styled.div<{ width: string }>`
  background: ${props => props.theme.colors.primary_green};
  height: 8px;
  border-radius: 9999px;
  width: ${props => props.width};
  transition: width 0.3s;
`;

const ProgressText = styled.div`
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.text.secondary};
  margin-top: ${props => props.theme.spacing.xs};
`;

const InputGroup = styled.div`
  position: relative;
`;

const AmountInput = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing.md};
  border: 2px solid ${props => props.theme.colors.grey_medium};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.typography.fontSize.md};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  outline: none;
  transition: border-color ${props => props.theme.transition.base};
  
  &:focus {
    border-color: ${props => props.theme.colors.primary_green};
  }
`;

const InputSuffix = styled.div`
  position: absolute;
  right: ${props => props.theme.spacing.sm};
  top: 50%;
  transform: translateY(-50%);
  color: ${props => props.theme.colors.text.secondary};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
`;

const InputHelp = styled.div`
  margin-top: ${props => props.theme.spacing.xs};
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.text.secondary};
  
  ul {
    list-style: none;
    padding: 0;
  }
  
  li {
    margin-bottom: 2px;
  }
`;

const ErrorMessage = styled.div`
  color: ${props => props.theme.colors.error};
  font-size: ${props => props.theme.typography.fontSize.sm};
  margin-top: ${props => props.theme.spacing.xs};
`;

const QuickAmounts = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.xs};
  margin-top: ${props => props.theme.spacing.sm};
  flex-wrap: wrap;
`;

const QuickAmountButton = styled.button`
  padding: ${props => `${props.theme.spacing.xs} ${props.theme.spacing.sm}`};
  font-size: ${props => props.theme.typography.fontSize.sm};
  border: 1px solid ${props => props.theme.colors.grey_medium};
  border-radius: ${props => props.theme.borderRadius.sm};
  background: ${props => props.theme.colors.white};
  cursor: pointer;
  transition: background-color ${props => props.theme.transition.base};
  
  &:hover {
    background-color: ${props => props.theme.colors.grey_light};
  }
`;

const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const DocumentTitle = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
  color: ${props => props.theme.colors.text.primary};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
`;

const DocumentPreview = styled.div`
  background-color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.md};
  height: 450px;
  overflow-y: auto;
   border: 1px solid ${props => props.theme.colors.grey_medium};
`;

const DocumentNote = styled.div`
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.text.secondary};
  background-color: ${props => props.theme.colors.light_green};
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.sm};
`;

const ModalFooter = styled.div`
  border-top: 1px solid ${props => props.theme.colors.grey_medium};
  background-color: ${props => props.theme.colors.grey_light};
  padding: ${props => props.theme.spacing.lg};
`;

const FooterContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  
  ${props => props.theme.media.tablet} {
    flex-direction: column;
    align-items: stretch;
  }
`;

const FooterInfo = styled.div`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.text.secondary};
  flex-shrink: 0; // Предотвращает сжатие информационного блока
`;

const ActiveButtonWrapper = styled.div`
  flex-grow: 1; // Заполняет все доступное пространство
  display: flex;
  justify-content: flex-end; // Выравнивание кнопки по правому краю
  
  ${props => props.theme.media.tablet} {
    justify-content: stretch;
  }
  
  .active-button {
    min-width: 220px; // Минимальная ширина для кнопки
  }
`;

const InfoRow = styled.div`
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const InfoLabel = styled.span`
  color: ${props => props.theme.colors.text.secondary};
`;

const InfoValue = styled.span<{ isGreen?: boolean }>`
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.isGreen
    ? props.theme.colors.primary_green
    : props.theme.colors.text.primary};
`;

// Основной компонент формы
interface SharePurchaseModalProps {
    onSubmit: (data: SharePurchaseFormData) => void;
    projectId: string;
}

export const SharePurchaseComponent: React.FC<SharePurchaseModalProps> = ({
                                                                          onSubmit,
                                                                          projectId
                                                                      }) => {
    return (
        <FormComponent projectId={projectId} onSubmit={onSubmit} />
    );
};

// Компонент обзора инвестиции
interface InvestmentOverviewProps {
    totalPropertyValue: number;
    alreadyInvested: number;
}

const InvestmentOverviewComponent: React.FC<InvestmentOverviewProps> = ({
                                                                                   totalPropertyValue,
                                                                                   alreadyInvested,
                                                                               }) => {
    const availableToInvest = totalPropertyValue - alreadyInvested;
    const fundedPercentage = ((alreadyInvested / totalPropertyValue) * 100).toFixed(1);

    return (
        <InvestmentOverview>
            <OverviewTitle>
                <RiMoneyDollarCircleLine size={20} />
                Обзор инвестиции
            </OverviewTitle>
            <OverviewDetails>
                <DetailRow>
                    <DetailLabel>Общая стоимость объекта:</DetailLabel>
                    <DetailValue>{totalPropertyValue.toLocaleString('ru-RU')} ₽</DetailValue>
                </DetailRow>
                <DetailRow>
                    <DetailLabel>Уже инвестировано:</DetailLabel>
                    <DetailValue>{alreadyInvested.toLocaleString('ru-RU')} ₽</DetailValue>
                </DetailRow>
                <DetailRow isTotal>
                    <DetailLabel isTotal>Доступно для инвестирования:</DetailLabel>
                    <DetailValue isTotal>{availableToInvest.toLocaleString('ru-RU')} ₽</DetailValue>
                </DetailRow>
            </OverviewDetails>

            <ProgressBar>
                <ProgressBg>
                    <ProgressFill width={`${fundedPercentage}%`} />
                </ProgressBg>
                <ProgressText>Профинансировано: {fundedPercentage}%</ProgressText>
            </ProgressBar>
        </InvestmentOverview>
    );
};

// Компонент быстрого выбора сумм
interface QuickAmountsProps {
    onAmountSelect: (amount: number) => void;
    availableAmount: number;
}

const QuickAmountsComponent: React.FC<QuickAmountsProps> = ({
                                                                onAmountSelect,
                                                                availableAmount
                                                            }) => {
    // Функция для округления суммы до ближайших 100 000 ₽
    const roundToHundredThousand = (value: number): number => {
        return Math.floor(value / 100000) * 100000;
    };

    // Вычисляем предлагаемые суммы
    const minAmount = 100000;  // Минимальная сумма всегда 100 000 ₽
    const maxAmount = roundToHundredThousand(availableAmount); // Максимальная сумма (доступная для инвестиций)

    // Суммы между минимальной и максимальной (1/3 и 2/3 от доступной суммы)
    const oneThirdAmount = roundToHundredThousand(availableAmount / 3);
    const twoThirdAmount = roundToHundredThousand(availableAmount * 2 / 3);

    // Проверка, что все суммы различаются и не меньше минимальной
    let amounts = [minAmount, oneThirdAmount, twoThirdAmount, maxAmount]
        .filter(amount => amount >= minAmount && amount <= maxAmount) // Исключаем некорректные значения
        .filter((amount, index, self) => self.indexOf(amount) === index); // Удаляем дубликаты

    // Если получилось меньше 4 сумм, добавляем промежуточные значения
    if (amounts.length < 4 && maxAmount > minAmount) {
        const step = Math.floor((maxAmount - minAmount) / 3);
        const roundedStep = roundToHundredThousand(Math.max(step, 100000));

        amounts = [
            minAmount,
            roundToHundredThousand(minAmount + roundedStep),
            roundToHundredThousand(minAmount + 2 * roundedStep),
            maxAmount
        ].filter((amount, index, self) => self.indexOf(amount) === index); // Удаляем дубликаты
    }

    // Сортируем суммы по возрастанию
    amounts.sort((a, b) => a - b);

    // Ограничиваем до 4 значений, если их стало больше
    amounts = amounts.slice(0, 4);

    return (
        <QuickAmounts>
            {amounts.map((amount, index) => (
                <QuickAmountButton
                    key={`quick-amount-${index}`}
                    type="button"
                    onClick={() => onAmountSelect(amount)}
                >
                    {amount.toLocaleString('ru-RU')} ₽
                </QuickAmountButton>
            ))}
        </QuickAmounts>
    );
};

// Компонент выбора типа покупателя
interface BuyerTypeSelectorProps {
    buyerType: InvestmentParticipationType;
    onBuyerTypeChange: (type: InvestmentParticipationType) => void;
}

const BuyerTypeSelectorComponent: React.FC<BuyerTypeSelectorProps> = ({
                                                                          buyerType,
                                                                          onBuyerTypeChange
                                                                      }) => {
    return (
        <div>
            <SectionTitle>Тип покупателя</SectionTitle>
            <BuyerTypeGrid>
                <BuyerTypeButton
                    type="button"
                    isActive={buyerType === InvestmentParticipationType.INDIVIDUAL}
                    onClick={() => onBuyerTypeChange(InvestmentParticipationType.INDIVIDUAL)}
                >
                    <BuyerTypeIcon>
                        <RiUserLine size={24} />
                    </BuyerTypeIcon>
                    <div style={{ fontSize: '14px', fontWeight: 500 }}>Физическое лицо</div>
                </BuyerTypeButton>
                <BuyerTypeButton
                    type="button"
                    isActive={buyerType === InvestmentParticipationType.LEGAL}
                    onClick={() => onBuyerTypeChange(InvestmentParticipationType.LEGAL)}
                >
                    <BuyerTypeIcon>
                        <RiBuilding2Line size={24} />
                    </BuyerTypeIcon>
                    <div style={{ fontSize: '14px', fontWeight: 500 }}>Юридическое лицо</div>
                </BuyerTypeButton>
            </BuyerTypeGrid>
        </div>
    );
};


// Компонент содержимого формы
interface FormComponentProps {
    projectId: string;
    onSubmit: (data: SharePurchaseFormData) => void;
}

const FormComponent: React.FC<FormComponentProps> = ({projectId, onSubmit}) => {
    const statsQuery = useGetSharesStatisticsQuery({projectId: projectId});
    const investmentCharacteristicsQuery = useGetInvestmentCharacteristicsQuery(projectId);

    return <QueryMerger queries={[statsQuery, investmentCharacteristicsQuery]}>
        {([stats, investmentCharacteristics]) => (
            <FormContent
                statistics={stats}
                investmentCharacteristics={investmentCharacteristics}
                projectId={projectId}
                onSubmit={onSubmit}
            />
        )}
    </QueryMerger>
}

interface FormContentProps {
    projectId: string;
    statistics: IInvestmentSharesStatistic,
    investmentCharacteristics: IInvestmentCharacteristics,
    onSubmit: (data: SharePurchaseFormData) => void;
}

const FormContent: React.FC<FormContentProps> = ({projectId, statistics, investmentCharacteristics, onSubmit}) => {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false); // Состояние для отслеживания отправки onSubmit

    const { individualUserPreview, organizationPreview } = useAppSelector(state => state.profile)

    const { authUserPreview } = useAppSelector(state => state.auth);
    const isGuest = () => {
        return authUserPreview?.roles === 'GUEST';
    };

    const alreadyInvested = statistics.purchaseInvestmentSharesAmount + statistics.reservedInvestmentSharesAmount;
    const availableToInvest = investmentCharacteristics.totalPrice - alreadyInvested;

    const schema = yup.object().shape({
        amount: yup
            .number()
            .typeError('Введите числовое значение')
            .required('Поле обязательно для заполнения')
            .min(100000, 'Минимальная сумма инвестиции: 100 000 ₽')
            .test(
                'is-divisible-by-100000',
                'Сумма должна быть кратна 100 000 ₽',
                value => value === undefined || value === null || value % 100000 === 0
            )
            .test(
                'not-exceeds-available',
                'Сумма не должна превышать доступный объем инвестиций',
                function(value) {
                    return value === undefined || value === null || value <= availableToInvest;
                }
            ),
        buyerType: yup
            .mixed<InvestmentParticipationType>()
            .oneOf(
                Object.values(InvestmentParticipationType),
                'Выберите корректный тип покупателя'
            )
            .required('Выберите тип покупателя')
    });

    const { register, handleSubmit, watch, setValue, formState: { errors, isValid } } = useForm<SharePurchaseFormData>({
        resolver: yupResolver(schema) as any,
        defaultValues: {
            amount: 100000,
            buyerType: InvestmentParticipationType.LEGAL
        },
        mode: 'onChange'
    });

    const amount = watch('amount');
    const buyerType = watch('buyerType');

    // Состояние для форматированного отображения суммы
    const [formattedAmount, setFormattedAmount] = useState<string>('100 000');

    // Форматирование числа для отображения с пробелами между разрядами
    const formatNumber = (value: number | undefined): string => {
        if (!value && value !== 0) return '';
        return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    };

    // Обработка изменения форматированной суммы
    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Удаляем все пробелы из ввода
        const rawValue = e.target.value.replace(/\s/g, '');

        // Проверяем, что это число
        if (/^\d*$/.test(rawValue)) {
            // Конвертируем в число и устанавливаем в форму
            const numericValue = rawValue ? parseInt(rawValue, 10) : 0;
            setValue('amount', numericValue, { shouldValidate: true });

            // Обновляем форматированное значение
            setFormattedAmount(formatNumber(numericValue));
        }
    };

    // При изменении amount через другие средства (например, QuickAmounts)
    useEffect(() => {
        setFormattedAmount(formatNumber(amount));
    }, [amount]);

    // Обработчики
    const handleQuickAmount = (quickAmount: number) => {
        setValue('amount', quickAmount, { shouldValidate: true });
        setFormattedAmount(formatNumber(quickAmount));
    };

    const handleBuyerTypeChange = (type: InvestmentParticipationType) => {
        setValue('buyerType', type);
    };

    const onFormSubmit = (data) => {
        if (isSubmitting) return;

        if (isGuest()) {
            // Редирект на страницу логина
            navigate(routesPath.login);
            return;
        }

        if (data.buyerType === InvestmentParticipationType.INDIVIDUAL && !individualUserPreview?.personal?.id) {
            // Редирект на страницу личного кабинета при отсутствии ЮЛ
            navigate(routesPath.profile);
            return;
        }

        if (data.buyerType === InvestmentParticipationType.LEGAL && !organizationPreview?.authUserId) {
            // Редирект на страницу личного кабинета при отсутствии ФЛ
            navigate(routesPath.profile);
            return;
        }

        return handleSubmit(async (formData) => {
            try {
                setIsSubmitting(true);
                await onSubmit(formData);
            } finally {
                setIsSubmitting(false);
            }
        })();
    }

    const sharePercentage = amount ? ((amount / investmentCharacteristics.totalPrice) * 100).toFixed(2) : '0.00';
    const displayAmount = amount ? formatNumber(amount) : '0';

    const isActionAvailable = isValid && amount > 0 && amount <= availableToInvest && !isSubmitting;

    const getPurchaseButtonText = () => {
        if (isGuest()) return 'Авторизуйтесь для покупки';

        if (buyerType === InvestmentParticipationType.INDIVIDUAL && !individualUserPreview?.personal?.id) {
            return "Заполните данные ФизЛица";
        }

        if (buyerType === InvestmentParticipationType.LEGAL && !organizationPreview?.authUserId) {
            return "Заполните данные ЮрЛица";
        }

        return `Купить долю - ${displayAmount} ₽`;
    };

    return (
        <>
            {/* Содержимое формы */}
            <ModalBody>
                {/* Левая колонка */}
                <LeftColumn>
                    {/* Выбор типа покупателя */}
                    <BuyerTypeSelectorComponent
                        buyerType={buyerType}
                        onBuyerTypeChange={handleBuyerTypeChange}
                    />

                    {/* Информация об инвестиции */}
                    <InvestmentOverviewComponent
                        totalPropertyValue={investmentCharacteristics.totalPrice}
                        alreadyInvested={alreadyInvested}
                    />

                    {/* Поле ввода суммы */}
                    <div>
                        <SectionTitle>Сумма инвестиции</SectionTitle>
                        <InputGroup>
                            <AmountInput
                                type="text"
                                placeholder="Введите сумму инвестиции"
                                value={formattedAmount}
                                onChange={handleAmountChange}
                                aria-invalid={!!errors.amount}
                            />
                            <InputSuffix>₽</InputSuffix>
                        </InputGroup>
                        {errors.amount && (
                            <ErrorMessage>{errors.amount.message}</ErrorMessage>
                        )}
                        <InputHelp>
                            <ul>
                                <li>• Минимальная инвестиция: 100 000 ₽</li>
                                <li>• Должна быть кратна 100 000 ₽</li>
                                <li>• Максимальная инвестиция: {formatNumber(availableToInvest)} ₽</li>
                                <li>• Ваша доля: {sharePercentage}%</li>
                                <li>• Ваш доход: {formatNumber(Math.round(parseFloat(sharePercentage) / 100 * investmentCharacteristics.priceAfterSelling))} ₽</li>
                            </ul>
                        </InputHelp>

                        <QuickAmountsComponent
                            onAmountSelect={handleQuickAmount}
                            availableAmount={availableToInvest}
                        />
                    </div>
                </LeftColumn>

                <DocumentPreviewComponent projectId={projectId} buyerType={buyerType}/>
            </ModalBody>

            {/* Подвал формы */}
            <ModalFooter>
                <FooterContent>
                    <FooterInfo>
                        <InfoRow>
                            <InfoLabel>Сумма инвестиции: </InfoLabel>
                            <InfoValue>{displayAmount} ₽</InfoValue>
                        </InfoRow>
                        <InfoRow>
                            <InfoLabel>Ожидаемая годовая доходность: </InfoLabel>
                            <InfoValue isGreen>{investmentCharacteristics.annualProfit}</InfoValue>
                        </InfoRow>
                    </FooterInfo>
                    <ActiveButtonWrapper>
                        <ActiveButton
                            onClick={onFormSubmit}
                            active={isActionAvailable}
                            disabled={!isActionAvailable}
                        >
                            {getPurchaseButtonText()}
                        </ActiveButton>
                    </ActiveButtonWrapper>
                </FooterContent>
            </ModalFooter>
        </>
    );
};

// Компонент предварительного договора
interface DocumentPreviewComponentProps {
    projectId: string;
    buyerType: InvestmentParticipationType;
}

// Компонент предварительного договора
interface DocumentPreviewComponentProps {
    projectId: string;
    buyerType: InvestmentParticipationType;
}

const DocumentPreviewComponent: React.FC<DocumentPreviewComponentProps> = ({
                                                                               projectId,
                                                                               buyerType,
                                                                           }) => {
    const [previewType, setPreviewType] = useState<InvestmentParticipationType>(buyerType);

    // При изменении buyerType обновляем previewType, если пользователь ещё не переключал самостоятельно
    useEffect(() => {
        setPreviewType(buyerType);
    }, [buyerType]);

    // Переключение типа документа для просмотра
    const handleDocumentTypeChange = (type: InvestmentParticipationType) => {
        setPreviewType(type);
    };

    return (
        <RightColumn>
            <DocumentTitle>
                <RiFileTextLine size={20} />
                <h3>Предварительный договор</h3>
            </DocumentTitle>

            {/* Кнопки выбора типа договора */}
            <DocTypeSwitcher>
                <DocTypeButton
                    isActive={previewType === InvestmentParticipationType.INDIVIDUAL}
                    onClick={() => handleDocumentTypeChange(InvestmentParticipationType.INDIVIDUAL)}
                >
                    Физическое лицо
                </DocTypeButton>
                <DocTypeButton
                    isActive={previewType === InvestmentParticipationType.LEGAL}
                    onClick={() => handleDocumentTypeChange(InvestmentParticipationType.LEGAL)}
                >
                    Юридическое лицо
                </DocTypeButton>
            </DocTypeSwitcher>

            <DocumentView projectId={projectId} documentType={previewType}/>

            <DocumentNote>
                <strong>Примечание:</strong> Это предварительная версия инвестиционного соглашения. Полный юридический документ будет предоставлен после завершения покупки.
            </DocumentNote>
        </RightColumn>
    );
};

// Дополнительные стилизованные компоненты для выбора типа договора
const DocTypeSwitcher = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.xs};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const DocTypeButton = styled.button<{ isActive: boolean }>`
  padding: ${props => `${props.theme.spacing.xs} ${props.theme.spacing.sm}`};
  border-radius: ${props => props.theme.borderRadius.sm};
  border: 1px solid ${props => props.isActive
    ? props.theme.colors.primary_green
    : props.theme.colors.grey_medium};
  background: ${props => props.isActive
    ? props.theme.colors.light_green
    : props.theme.colors.white};
  color: ${props => props.isActive
    ? props.theme.colors.dark_green
    : props.theme.colors.text.secondary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all ${props => props.theme.transition.base};
  flex: 1;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary_green};
  }
`;

// Компонент просмотра документа
interface DocumentViewProps {
    projectId: string;
    documentType: InvestmentParticipationType;
}

const DocumentView: React.FC<DocumentViewProps> = ({
                                                       projectId,
                                                       documentType
                                                   }) => {

    const query = useGetProjectInvestmentDocumentTemplatesQuery({projectId: projectId});

    return (
        <QueryHandler
            {...query}
            onRetry={query.refetch}
            errorComponent={<div>Не удалось загрузить данные загруженного шаблона</div>}
        >
            {(templates) => {
                const fileInfo = templates.data
                    .find(template => template.participationType == documentType)
                    ?.fileInfo;
                return (fileInfo ? <DocumentViewContent fileInfo={fileInfo}/> : <text> Шаблон не загрузили </text>)
            }}
        </QueryHandler>
    )
}

interface DocumentViewContentProps {
    fileInfo: IFileInfoPreview;
}

const DocumentViewContent: React.FC<DocumentViewContentProps> = ({fileInfo}) => {
    return (
        <DocumentPreview>
          <DocumentViewer
            fileId={fileInfo.id}
            fileExtension={fileInfo.filenameData.extension}
          />
        </DocumentPreview>
    );
};