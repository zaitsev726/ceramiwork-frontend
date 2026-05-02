import { FC } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { ActStatus, useFindAllActsQuery } from '@/clients/projects/shares';
import { useGetDocumentQuery } from '@/clients/documentmanagement/root/documentsApi';
import { useUploadFileIntoEDMSMutation } from '@/clients/documentmanagement/edms/edmsApi';
import { AlertCircle, CheckCircle2, FileCheck2 } from 'lucide-react';
import { DocumentViewPreview } from '@/clients/documentmanagement/root/dto/DocumentViewPreview';
import { BaseDocumentSigner, SigningStatus } from './BaseDocumentSigner';

interface ActSignerProps {
  /** ID транша, для которого подписывается акт */
  trancheId: string;
  /** Роль текущего пользователя */
  currentUserRole: 'ADMIN' | 'BUYER';
  /** Callback после успешного подписания */
  onSigningComplete?: () => void;
}

/**
 * Компонент для подписания акта приема-передачи через систему ЭДО
 *
 * Использует BaseDocumentSigner для единообразного интерфейса подписания.
 * Отличается от DocumentSigner акцентным цветом и титульной информацией.
 *
 * Процесс подписания акта:
 * 1. Получение акта для транша через useFindAllActsQuery
 * 2. Проверка наличия документа акта и ссылки на ЭДО
 * 3. Администратор загружает акт в ЭДО
 * 4. Участники переходят в ЭДО для подписания
 * 5. Backend автоматически отслеживает статусы подписания и обновляет ActStatus
 * 6. После подписания обновление может занять несколько минут
 */
export const ActSigner: FC<ActSignerProps> = ({
  trancheId,
  currentUserRole,
  onSigningComplete
}) => {
  // Получаем акт для транша
  const actQuery = useWrappedRTKQuery(
    useFindAllActsQuery({
      tranchesIds: [trancheId],
      pageNum: 0,
      pageSize: 1
    })
  );

  // Получаем полную информацию о документе акта
  const act = actQuery.data?.data[0];
  const documentQuery = useWrappedRTKQuery(
    useGetDocumentQuery(act?.document.fileId ?? '', {
      skip: !act?.document.fileId
    })
  );

  const [uploadToEDMS, { isLoading: isUploading }] = useUploadFileIntoEDMSMutation();

  const handleUploadToEDMS = async (fileId: string) => {
    try {
      const result = await uploadToEDMS({ fileId }).unwrap();

      // После загрузки открываем ссылку на ЭДО
      if (result.edmsUrl) {
        window.open(result.edmsUrl, '_blank');
      }

      if (onSigningComplete) {
        onSigningComplete();
      }
    } catch (error) {
      console.error('Ошибка при загрузке акта в ЭДО:', error);
    }
  };

  const handleOpenEDMS = (edmsUrl: string) => {
    window.open(edmsUrl, '_blank');
  };

  const getStatusInfo = (status: ActStatus, hasEdmsUrl: boolean): SigningStatus => {
    if (!hasEdmsUrl) {
      return {
        label: 'Не загружен в ЭДО',
        variant: 'secondary',
        description: 'Акт необходимо загрузить в систему электронного документооборота',
        icon: AlertCircle
      };
    }

    switch (status) {
      case ActStatus.ACT_AWAITS_SIGNING_ACT_BY_ADMIN:
        return {
          label: 'Ожидает подписания администратором',
          variant: 'secondary',
          description: 'Акт загружен в ЭДО. Администратор должен подписать документ первым.',
          icon: AlertCircle
        };
      case ActStatus.ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER:
        return {
          label: 'Ожидает подписания покупателем',
          variant: 'default',
          description: 'Администратор подписал акт. Теперь покупатель должен подписать документ.',
          icon: AlertCircle
        };
      case ActStatus.COMPLETED:
        return {
          label: 'Полностью подписан',
          variant: 'outline',
          description: 'Акт подписан обеими сторонами. Транш завершен.',
          icon: CheckCircle2
        };
    }
  };

  const canUserSign = (document: DocumentViewPreview, actStatus: ActStatus): boolean => {
    const canAdminSign =
      currentUserRole === 'ADMIN' && actStatus === ActStatus.ACT_AWAITS_SIGNING_ACT_BY_ADMIN;
    const canBuyerSign =
      currentUserRole === 'BUYER' && actStatus === ActStatus.ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER;

    return canAdminSign || canBuyerSign;
  };

  if (!act) {
    return (
      <Card className='bg-muted/50 border-dashed'>
        <CardContent className='py-8'>
          <p className='text-center text-muted-foreground'>Акт приема-передачи еще не создан</p>
          <p className='text-center text-sm text-muted-foreground mt-2'>
            Акт будет автоматически создан при завершении строительства транша
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <QueryHandler {...documentQuery}>
      {document => {
        const hasEdmsUrl = !!document.externalUrl;
        const statusInfo = getStatusInfo(act.status, hasEdmsUrl);
        const isCompleted = act.status === ActStatus.COMPLETED;
        const canSign = canUserSign(document, act.status);

        return (
          <BaseDocumentSigner
            document={document}
            title='Подписание акта приема-передачи'
            titleIcon={FileCheck2}
            accentColor='accent'
            statusInfo={statusInfo}
            canSign={canSign}
            currentUserRole={currentUserRole}
            isCompleted={isCompleted}
            isUploading={isUploading}
            onUploadToEDMS={() => handleUploadToEDMS(document.fileId)}
            onOpenEDMS={() => handleOpenEDMS(document.externalUrl!)}
            uploadButtonText='Загрузить акт в ЭДО'
            completionMessage='Акт подписан обеими сторонами. Транш завершен.'
          />
        );
      }}
    </QueryHandler>
  );
};
