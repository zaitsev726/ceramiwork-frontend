import { FC } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { useGetDocumentQuery } from '@/clients/documentmanagement/root/documentsApi';
import { useUploadFileIntoEDMSMutation } from '@/clients/documentmanagement/edms/edmsApi';
import { AlertCircle, CheckCircle2, FileSignature } from 'lucide-react';
import { DocumentViewPreview } from '@/clients/documentmanagement/root/dto/DocumentViewPreview';
import { BaseDocumentSigner, SigningStatus } from './BaseDocumentSigner';
import { ActionComponentProps } from '../core/types';

interface DocumentSignerProps {
  documentId: string;
  currentUserRole: 'ADMIN' | 'BUYER';
  onSigningComplete?: () => void;
}

/**
 * Компонент для подписания основных документов проекта через систему ЭДО
 *
 * Использует BaseDocumentSigner для единообразного интерфейса подписания.
 * Отличается от ActSigner титульной информацией и цветовым акцентом.
 *
 * Процесс подписания:
 * 1. Администратор загружает документ в ЭДО
 * 2. Оба участника переходят в ЭДО для подписания
 * 3. Backend автоматически отслеживает статусы
 * 4. После подписания обновление статуса может занять несколько минут
 */
export const DocumentSigner: FC<DocumentSignerProps> = ({
  documentId,
  currentUserRole,
  onSigningComplete
}) => {
  const documentQuery = useWrappedRTKQuery(useGetDocumentQuery(documentId));

  const [uploadToEDMS, { isLoading: isUploading }] = useUploadFileIntoEDMSMutation();

  const handleUploadToEDMS = async () => {
    try {
      const result = await uploadToEDMS({ fileId: documentId }).unwrap();

      // После загрузки открываем ссылку на ЭДО
      if (result.edmsUrl) {
        window.open(result.edmsUrl, '_blank');
      }

      if (onSigningComplete) {
        onSigningComplete();
      }
    } catch (error) {
      console.error('Ошибка при загрузке документа в ЭДО:', error);
    }
  };

  const handleOpenEDMS = (edmsUrl: string) => {
    window.open(edmsUrl, '_blank');
  };

  const getSigningStatus = (document: DocumentViewPreview): SigningStatus => {
    const hasEdmsUrl = !!document.externalUrl;
    const participants = document.participants || [];
    const signedCount = participants.filter(p => p.signed).length;
    const totalParticipants = participants.length;

    if (!hasEdmsUrl) {
      return {
        label: 'Не загружен в ЭДО',
        variant: 'secondary',
        description: 'Документ необходимо загрузить в систему электронного документооборота',
        icon: AlertCircle
      };
    }

    if (signedCount === 0) {
      return {
        label: 'Ожидание подписания',
        variant: 'default',
        description: 'Документ загружен в ЭДО. Ожидается подписание участниками.',
        icon: AlertCircle
      };
    }

    if (signedCount < totalParticipants) {
      return {
        label: `Подписан частично (${signedCount}/${totalParticipants})`,
        variant: 'default',
        description: `Документ подписан ${signedCount} из ${totalParticipants} участников.`,
        icon: AlertCircle
      };
    }

    return {
      label: 'Полностью подписан',
      variant: 'outline',
      description: 'Документ подписан всеми участниками. Подписание завершено.',
      icon: CheckCircle2
    };
  };

  const canUserSign = (document: DocumentViewPreview): boolean => {
    const participants = document.participants || [];
    const currentParticipant = participants.find(
      p =>
        (currentUserRole === 'ADMIN' && p.participationOrder === 1) ||
        (currentUserRole === 'BUYER' && p.participationOrder === 2)
    );

    return currentParticipant ? !currentParticipant.signed : false;
  };

  return (
    <QueryHandler {...documentQuery}>
      {document => {
        const statusInfo = getSigningStatus(document);
        const isCompleted = statusInfo.label === 'Полностью подписан';
        const canSign = canUserSign(document);

        return (
          <BaseDocumentSigner
            document={document}
            title='Подписание документа'
            titleIcon={FileSignature}
            accentColor='primary'
            statusInfo={statusInfo}
            canSign={canSign}
            currentUserRole={currentUserRole}
            isCompleted={isCompleted}
            isUploading={isUploading}
            onUploadToEDMS={handleUploadToEDMS}
            onOpenEDMS={() => handleOpenEDMS(document.externalUrl!)}
            uploadButtonText='Загрузить документ в ЭДО'
            completionMessage='Документ успешно подписан всеми участниками'
          />
        );
      }}
    </QueryHandler>
  );
};

/**
 * Wrapper для использования DocumentSigner через ActionComponent интерфейс
 */
export const DocumentSignerAction: FC<ActionComponentProps> = ({
  payload,
  userRole,
  onComplete
}) => {
  if (!payload.documentId) return null;

  return (
    <DocumentSigner
      documentId={payload.documentId}
      currentUserRole={userRole}
      onSigningComplete={onComplete}
    />
  );
};
