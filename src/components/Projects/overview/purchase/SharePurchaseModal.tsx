import React, { useState } from 'react';
import { Button } from 'primereact/button';
import {
    StyledDialog,
    Content,
    ShareInfo,
    ShareDetails,
    ShareDetail,
    ShareTitle,
    SharePrice,
    FeesIncluded,
    CustomerType,
    TypeTitle,
    TypeOptions,
    TypeOption,
    TypeOptionTitle,
    RadioCustom,
    TypeOptionDesc,
    AgreementPreview,
    PreviewTabs,
    PreviewTab,
    PreviewContainer,
    DownloadIcon,
    Footer,
    TotalPrice,
    PriceValue,
    ActionButtons
} from './styles';

interface SharePurchaseModalProps {
    visible: boolean;
    onHide: () => void;
    share: {
        name: string;
        price: number;
        currency: string;
    };
    onPurchase: () => void;
}

const SharePurchaseModal: React.FC<SharePurchaseModalProps> = ({
                                                                   visible,
                                                                   onHide,
                                                                   share,
                                                                   onPurchase
                                                               }) => {
    const [customerType, setCustomerType] = useState<'individual' | 'company'>('individual');
    const [activeTab, setActiveTab] = useState<'preview' | 'terms'>('preview');

    const handlePurchase = () => {
        onPurchase();
        onHide();
    };

    return (
        <StyledDialog
            visible={visible}
            onHide={onHide}
            header="Покупка акций"
            draggable={false}
            resizable={false}
            style={{ width: '650px' }}
        >
            <Content>
                <ShareInfo>
                    <ShareDetails>
                        <ShareDetail>
                            <ShareTitle>{share.name}</ShareTitle>
                            <div>Акции компании</div>
                            <SharePrice>
                                {share.price} {share.currency}
                            </SharePrice>
                            <FeesIncluded>Включая все комиссии</FeesIncluded>
                        </ShareDetail>
                    </ShareDetails>
                </ShareInfo>

                <CustomerType>
                    <TypeTitle>Тип покупателя</TypeTitle>
                    <TypeOptions>
                        <TypeOption
                            isSelected={customerType === 'individual'}
                            onClick={() => setCustomerType('individual')}
                        >
                            <TypeOptionTitle>
                                <RadioCustom isSelected={customerType === 'individual'} />
                                Физическое лицо
                            </TypeOptionTitle>
                            <TypeOptionDesc>
                                Для личных инвестиций и частных лиц
                            </TypeOptionDesc>
                        </TypeOption>

                        <TypeOption
                            isSelected={customerType === 'company'}
                            onClick={() => setCustomerType('company')}
                        >
                            <TypeOptionTitle>
                                <RadioCustom isSelected={customerType === 'company'} />
                                Юридическое лицо
                            </TypeOptionTitle>
                            <TypeOptionDesc>
                                Для компаний и бизнеса
                            </TypeOptionDesc>
                        </TypeOption>
                    </TypeOptions>
                </CustomerType>

                <AgreementPreview>
                    <PreviewTabs>
                        <PreviewTab
                            isActive={activeTab === 'preview'}
                            onClick={() => setActiveTab('preview')}
                        >
                            Предпросмотр договора
                        </PreviewTab>
                        <PreviewTab
                            isActive={activeTab === 'terms'}
                            onClick={() => setActiveTab('terms')}
                        >
                            Условия сделки
                        </PreviewTab>
                    </PreviewTabs>

                    <PreviewContainer>
                        {activeTab === 'preview' ? (
                            <div>Здесь будет предпросмотр договора о покупке акций...</div>
                        ) : (
                            <div>Здесь будут условия сделки...</div>
                        )}
                    </PreviewContainer>

                    <Button
                        text
                        icon={
                            <DownloadIcon>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                    <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                                </svg>
                            </DownloadIcon>
                        }
                        label="Скачать договор"
                    />
                </AgreementPreview>
            </Content>

            <Footer>
                <TotalPrice>
                    Итого: <PriceValue>{share.price} {share.currency}</PriceValue>
                </TotalPrice>

                <ActionButtons>
                    <Button text label="Отмена" onClick={onHide} />
                    <Button label="Купить" onClick={handlePurchase} />
                </ActionButtons>
            </Footer>
        </StyledDialog>
    );
};

export default SharePurchaseModal;