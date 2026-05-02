// src/components/About/Legals/index.tsx

import React, { useState } from 'react';
import {
    LegalContainer,
    PageTitle,
    TabsContainer,
    Tab,
    DocumentContainer,
    DocumentTitle,
    DocumentDate,
    DocumentSection,
    SectionTitle,
    Paragraph,
    List,
    ListItem,
    TableOfContents,
    TOCTitle,
    TOCList,
    TOCItem,
    PrintButton,
    LastUpdated
} from './styled';

// Импорт данных документов
import agreementData from './data/agreement.json';
import privacyData from './data/privacy.json';
import rulesData from './data/rules.json';
import investmentData from './data/investment.json';

// Типы документов для навигации
type DocumentType = 'agreement' | 'privacy' | 'rules' | 'investment';

// Интерфейс для секции документа
interface ISection {
    id: string;
    title: string;
    content: string;
    list?: string[];
}

// Интерфейс для документа
interface IDocument {
    title: string;
    date: string;
    sections: ISection[];
}

const LegalPage: React.FC = () => {
    const [activeDocument, setActiveDocument] = useState<DocumentType>('agreement');

    // Получаем данные активного документа
    const getDocumentData = (): IDocument => {
        switch (activeDocument) {
            case 'agreement':
                return agreementData;
            case 'privacy':
                return privacyData;
            case 'rules':
                return rulesData;
            case 'investment':
                return investmentData;
            default:
                return agreementData;
        }
    };

    const documentData = getDocumentData();

    return (
        <LegalContainer>
            <PageTitle>Правовая информация</PageTitle>

            <TabsContainer>
                <Tab
                    active={activeDocument === 'agreement'}
                    onClick={() => setActiveDocument('agreement')}
                >
                    Пользовательское соглашение
                </Tab>
                <Tab
                    active={activeDocument === 'privacy'}
                    onClick={() => setActiveDocument('privacy')}
                >
                    Политика конфиденциальности
                </Tab>
                <Tab
                    active={activeDocument === 'rules'}
                    onClick={() => setActiveDocument('rules')}
                >
                    Правила сервиса
                </Tab>
                <Tab
                    active={activeDocument === 'investment'}
                    onClick={() => setActiveDocument('investment')}
                >
                    Условия инвестирования
                </Tab>
            </TabsContainer>

            <DocumentContainer>
                <DocumentTitle>{documentData.title}</DocumentTitle>
                <DocumentDate>{documentData.date}</DocumentDate>

                <TableOfContents>
                    <TOCTitle>Содержание</TOCTitle>
                    <TOCList>
                        {documentData.sections.map((section) => (
                            <TOCItem key={section.id}>
                                <a href={`#${section.id}`}>{section.title}</a>
                            </TOCItem>
                        ))}
                    </TOCList>
                </TableOfContents>

                {documentData.sections.map((section) => (
                    <DocumentSection key={section.id} id={section.id}>
                        <SectionTitle>{section.title}</SectionTitle>
                        <Paragraph>{section.content}</Paragraph>
                        {section.list && (
                            <List>
                                {section.list.map((item, index) => (
                                    <ListItem key={index}>{item}</ListItem>
                                ))}
                            </List>
                        )}
                    </DocumentSection>
                ))}

                <LastUpdated>Последнее обновление документа: {documentData.date.replace('Редакция от ', '')}</LastUpdated>
            </DocumentContainer>
        </LegalContainer>
    );
};

export default LegalPage;