import React, { FC } from "react";
import { Dialog } from "primereact/dialog";
import { DocumentViewer } from "../DocxViewer/DocumentViewer";
import { IInvestmentSharePreview } from "../../store/projects/shares/types";
import { useGetDocumentQuery } from "../../clients/documentmanagement/root/documentsApi";
import { signDocument } from "../../store/documents/actions";
import { useAppDispatch } from "../../store";
import { ActiveButton, CancelButton } from "../common/Buttons/styles";
import {
    Modal,
    ModalContent,
    ModalDivider,
    ModalFooter
} from "./styles";
import { FileByIdViewer } from '../common/File/FileByIdViewer';

interface DocumentViewModalProps {
    visible: boolean;
    onHide: () => void;
    selectedShare: IInvestmentSharePreview | null;
    getButtonText: (share: IInvestmentSharePreview) => string;
    isSigningEnabled: (share: IInvestmentSharePreview) => boolean;
    onDownload: (fileId: string) => Promise<void>;
    isAdmin: boolean;
}

export const DocumentViewModal: FC<DocumentViewModalProps> = ({
                                                                  visible,
                                                                  onHide,
                                                                  selectedShare,
                                                                  getButtonText,
                                                                  isSigningEnabled,
                                                                  onDownload,
                                                                  isAdmin,
                                                              }) => {
    const dispatch = useAppDispatch();

    // Запрашиваем данные документа только если модалка открыта и есть выбранная доля
    const fileId = selectedShare?.participantDocumentFileId || '';
    const shouldFetch = visible && !!fileId;

    const { data: documentData } = useGetDocumentQuery(fileId, {
        skip: !shouldFetch
    });

    const getFileExtension = (share: IInvestmentSharePreview): string => {
        switch (share.status) {
            case 'NEW':
            case 'WAITING_FOR_SIGNATURE_BY_ADMIN':
            case 'WAITING_FOR_SIGNATURE_BY_CUSTOMER':
                return 'docx';
            case 'PURCHASED':
                return 'pdf';
            default:
                return 'pdf';
        }
    };

    const handleSignDocument = async (fileId: string) => {
        try {
            // Используем полученные данные документа
            if (!isAdmin && documentData?.externalUrl) {
                // Для не-админа используем URL из документа
                console.log('Redirecting not admin to:', documentData.externalUrl);
                window.open(documentData.externalUrl, '_blank', 'noopener,noreferrer');
            } else {
                // Для админа используем текущую логику с вызовом signDocument
                const response = await dispatch(signDocument(fileId)).unwrap();
                console.log('Response from signDocument:', response);
                if (response?.edmsUrl) {
                    console.log('Redirecting to:', response.edmsUrl);
                    window.open(response.edmsUrl, '_blank', 'noopener,noreferrer');
                } else {
                    console.error('Не получена URL для подписания документа');
                }
            }
        } catch (err) {
            console.error('Ошибка при подписании документа:', err);
        }
    };

    const handleActionClick = async () => {
        if (!selectedShare) return;

        if (selectedShare.status === 'PURCHASED' || !isSigningEnabled(selectedShare)) {
            await onDownload(selectedShare.participantDocumentFileId);
        } else {
            await handleSignDocument(selectedShare.participantDocumentFileId);
        }
    };

    return (
        <Dialog
          blockScroll={true}
          draggable={false}
          visible={visible}
          onHide={onHide}
          header="Договор приобретения доли"
          className='documents-modal documents__modal'
        >
            {selectedShare && (
                <ModalContent>
                    <ModalDivider />
                    <FileByIdViewer
                        fileId={selectedShare.participantDocumentFileId}
                    />
                    <ModalFooter>
                        <CancelButton onClick={onHide}>
                            Отмена
                        </CancelButton>
                        <ActiveButton
                            active={true}
                            onClick={handleActionClick}
                        >
                            {getButtonText(selectedShare)}
                        </ActiveButton>
                    </ModalFooter>
                </ModalContent>
            )}
        </Dialog>
    );
};