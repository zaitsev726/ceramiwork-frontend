import {FC, useState} from "react";
import {useAppSelector} from "../../store";
import {IInvestmentShare, IInvestmentSharePreview, InvestmentShareStatus} from "../../store/projects/shares/types";
import {filesApi} from "../../services/api/filesApi";
import axios from "axios";
import {DocumentViewModal} from "./PortfolioViewModal";
import {GridItem, ResponsiveGrid} from "../common/Collections/styles";
import {
    PortfolioWrapper,
    PortfolioContainer,
    PortfolioTitle,
    StatsGrid,
    StatCard,
    StatTitle,
    StatValue,
    SectionHeader,
    SectionTitle,
    SectionDivider,
    ShareImage,
    ShareId,
    ShareDetails,
    ShareInfo,
    InfoItem,
    InfoLabel,
    InfoValue,
    StatusTag,
    CardActions,
    PrimaryButton,
    ShareCard
} from "./styles";
import {QueryHandler} from "../common/DataQuery";
import {useGetSharesQuery} from "../../store/projects/shares/api";

export const PortfolioPage: FC = () => {
    const {authUserPreview} = useAppSelector(state => state.auth)

    const isAdmin = authUserPreview.roles === 'ADMIN';

    const request = isAdmin ? { pageNum: 0, pageSize: 100 } : { participantId: authUserPreview.userId, pageNum: 0, pageSize: 100 }

    const query = useGetSharesQuery(request);

    return (
        <QueryHandler
            {...query}
            onRetry={query.refetch}
            errorComponent={<div>Не удалось загрузить портфель долей</div>}
        >
            {(page) => (
                <PortfolioPageContent
                    shares={page.data} isAdmin={isAdmin}
                />
            )}
        </QueryHandler>
    )
}

interface PortfolioPageContentProps {
    shares: IInvestmentSharePreview[];
    isAdmin: boolean;
}

const PortfolioPageContent: FC<PortfolioPageContentProps> = ({
                                                                shares,
                                                                isAdmin,
                                                            }) => {

    const [selectedShare, setSelectedShare] = useState<IInvestmentShare | null>(null);
    const [showDocumentModal, setShowDocumentModal] = useState(false);

    const handleViewDocument = (share: IInvestmentShare) => {
        setSelectedShare(share);
        setShowDocumentModal(true);
    };

    const calculateTotalValue = () => {
        return shares.reduce((total, share) => total + share.amount, 0);
    };

    const calculatePendingDocuments = () => {
        const targetStatus = isAdmin
            ? InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN
            : InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER
        return shares.filter(share => share.status == targetStatus).length;
    };

    const getStatusText = (share: IInvestmentSharePreview) => {

        switch (share.status) {
            case InvestmentShareStatus.NEW:
                return 'Доступно к покупке';
            case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN:
                return isAdmin ? 'Требуется подпись' : 'Ожидает подписания продавцом';
            case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER:
                return isAdmin ? 'Ожидает подписания покупателем' : 'Требуется подпись';
            case InvestmentShareStatus.PURCHASED:
                return 'Доля оформлена';
        }
    };

    const handleDownloadClick = async (fileId: string) => {
        if (!fileId) {
            return
        }
        try {
            const response = await filesApi.getFileUrl(fileId);
            const { fileUrl, filenameData } = response;

            if (!fileUrl) {
                throw new Error('No file URL received');
            }

            const fileResponse = await axios.get(fileUrl, {responseType: 'blob'});
            const blob = new Blob([fileResponse.data], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.download = `${filenameData.name}.${filenameData.extension}`;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading file:', error);
        }
    };

    const isSigningEnabled = (share: IInvestmentSharePreview) => {

        switch (share.status) {
            case 'NEW':
                return false;
            case 'WAITING_FOR_SIGNATURE_BY_ADMIN':
                return isAdmin;
            case 'WAITING_FOR_SIGNATURE_BY_CUSTOMER':
                return !isAdmin;
            case 'PURCHASED':
                return false;
            default:
                return false;
        }
    };

    const getButtonText = (share: IInvestmentSharePreview) => {

        switch (share.status) {
            case 'NEW':
                return 'Доступно к покупке';
            case 'WAITING_FOR_SIGNATURE_BY_ADMIN':
                return isAdmin ? 'Подписать документ' : 'Просмотреть документ';
            case 'WAITING_FOR_SIGNATURE_BY_CUSTOMER':
                return isAdmin ? 'Просмотреть документ' : 'Подписать документ';
            case 'PURCHASED':
                return 'Просмотреть документ';
            default:
                return 'Просмотреть документ';
        }
    };

    return (
        <PortfolioWrapper>
            <PortfolioContainer>
                <PortfolioTitle>Инвестиционный портфель</PortfolioTitle>

                <StatsGrid>
                    <StatCard>
                        <StatTitle>Число сделок</StatTitle>
                        <StatValue>{shares.length}</StatValue>
                    </StatCard>
                    <StatCard>
                        <StatTitle>Общая сумма сделок</StatTitle>
                        <StatValue>₽{calculateTotalValue().toLocaleString()}</StatValue>
                    </StatCard>
                    <StatCard>
                        <StatTitle>Ожидают подписания</StatTitle>
                        <StatValue>{calculatePendingDocuments()}</StatValue>
                    </StatCard>
                </StatsGrid>

                <SectionHeader>
                    <SectionTitle>Приобретенные доли</SectionTitle>
                    <SectionDivider />
                </SectionHeader>

                <ResponsiveGrid>
                    {shares.map((share) => (
                        <GridItem key={share.id}>
                            <ShareCard>
                            <ShareImage>
                                {/*{share.projectImageId ? (*/}
                                {/*    <FileImage */}
                                {/*        fileId={share.projectImageId}*/}
                                {/*        alt={share.projectTitle}*/}
                                {/*        className="portfolio__share-image-content"*/}
                                {/*    />*/}
                                {/*) : (*/}
                                {/*    <div className="portfolio__share-image-placeholder"></div>*/}
                                {/*)}*/}
                                <ShareId>#{share.publicId}</ShareId>
                            </ShareImage>
                            <ShareDetails>
                                {/*<ShareTitle>{share.projectTitle}</ShareTitle>*/}
                                <ShareInfo>
                                    <InfoItem>
                                        <InfoLabel>Идентификатор доли</InfoLabel>
                                        <InfoValue>{share.publicId}</InfoValue>
                                    </InfoItem>
                                    <InfoItem>
                                        <InfoLabel>Стоимость</InfoLabel>
                                        <InfoValue>{share.amount.toLocaleString()} ₽</InfoValue>
                                    </InfoItem>
                                </ShareInfo>
                                <StatusTag isCompleted={share.status === "PURCHASED"}>
                                    {getStatusText(share)}
                                </StatusTag>
                                <CardActions>
                                    <PrimaryButton
                                        onClick={() => handleViewDocument(share)}
                                        disabled={share.status === 'NEW'}
                                    >
                                        {/*<span className="portfolio__doc-icon"></span>*/}
                                        {getButtonText(share)}
                                    </PrimaryButton>
                                </CardActions>
                            </ShareDetails>
                            </ShareCard>
                        </GridItem>
                    ))}
                </ResponsiveGrid>
            </PortfolioContainer>

            <DocumentViewModal
                visible={showDocumentModal}
                onHide={() => setShowDocumentModal(false)}
                selectedShare={selectedShare}
                getButtonText={getButtonText}
                isSigningEnabled={isSigningEnabled}
                onDownload={handleDownloadClick}
                isAdmin={isAdmin}
            />
        </PortfolioWrapper>
    );
};