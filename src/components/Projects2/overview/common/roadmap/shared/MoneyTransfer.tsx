/**
 * MoneyTransfer - Компонент управления денежными переводами
 * 
 * Переиспользуемый компонент для оплаты.
 * Используется во всех типах этапов.
 */

import { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import {
  MoneyTransferStatus,
  useFindAllMoneyTransfersQuery,
  usePatchMoneyTransferMutation
} from '@/clients/projects/shares';
import { Check, DollarSign, FileText, Loader2, Send } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alerts';
import { DocumentViewer } from './DocumentViewer';
import { ActionComponentProps } from '../core/types';
import { formatCurrency } from '../core/utils';

interface MoneyTransferProps {
  shareId: string;
  trancheId?: string;
  currentUserRole: 'ADMIN' | 'BUYER';
  onTransferComplete?: () => void;
}

/**
 * Компонент для управления денежными переводами
 *
 * Процесс:
 * 1. NEW → Покупатель отмечает, что отправил деньги → MONEY_WAS_SENT
 * 2. MONEY_WAS_SENT → Администратор подтверждает получение → MONEY_WAS_RECEIVED
 * 3. MONEY_WAS_RECEIVED → Завершение (автоматическое на backend)
 *
 * Для долевых проектов: 1 перевод на долю
 * Для траншевых проектов: несколько переводов, нужно найти по trancheId
 */
export const MoneyTransfer: FC<MoneyTransferProps> = ({
  shareId,
  trancheId,
  currentUserRole,
  onTransferComplete
}) => {
  const transfersQuery = useWrappedRTKQuery(
    useFindAllMoneyTransfersQuery({
      investmentShareId: shareId,
      pageNum: 0,
      pageSize: 100
    })
  );

  const [patchTransfer, { isLoading: isPatching }] = usePatchMoneyTransferMutation();

  const handleMarkAsSent = async (transferId: string) => {
    try {
      await patchTransfer({
        moneyTransferId: transferId,
        request: { status: MoneyTransferStatus.MONEY_WAS_SENT }
      }).unwrap();

      if (onTransferComplete) {
        onTransferComplete();
      }
    } catch (error) {
      console.error('Ошибка при отметке отправки денег:', error);
    }
  };

  const handleConfirmReceived = async (transferId: string) => {
    try {
      await patchTransfer({
        moneyTransferId: transferId,
        request: { status: MoneyTransferStatus.MONEY_WAS_RECEIVED }
      }).unwrap();

      if (onTransferComplete) {
        onTransferComplete();
      }
    } catch (error) {
      console.error('Ошибка при подтверждении получения денег:', error);
    }
  };

  const getStatusBadge = (status: MoneyTransferStatus) => {
    const config = {
      [MoneyTransferStatus.NEW]: {
        label: 'Ожидание оплаты',
        variant: 'secondary' as const
      },
      [MoneyTransferStatus.MONEY_WAS_SENT]: {
        label: 'Деньги отправлены',
        variant: 'default' as const
      },
      [MoneyTransferStatus.MONEY_WAS_RECEIVED]: {
        label: 'Деньги получены',
        variant: 'outline' as const
      }
    };

    const { label, variant } = config[status] || config[MoneyTransferStatus.NEW];

    return <Badge variant={variant}>{label}</Badge>;
  };

  return (
    <QueryHandler {...transfersQuery}>
      {transfersData => {
        const moneyTransfers = transfersData.data;

        if (moneyTransfers.length === 0) {
          return (
            <Alert>
              <AlertDescription>
                Денежный перевод не найден. Возможно, документ еще не подписан.
              </AlertDescription>
            </Alert>
          );
        }

        const relevantTransfer = trancheId
          ? moneyTransfers.find(mt => mt.trancheId === trancheId)
          : moneyTransfers[0];

        if (!relevantTransfer) {
          return (
            <Alert>
              <AlertDescription>Денежный перевод для данного транша не найден.</AlertDescription>
            </Alert>
          );
        }

        const isCompleted = relevantTransfer.status === MoneyTransferStatus.MONEY_WAS_RECEIVED;
        const isSent = relevantTransfer.status === MoneyTransferStatus.MONEY_WAS_SENT;
        const isNew = relevantTransfer.status === MoneyTransferStatus.NEW;

        return (
          <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
            <CardHeader className='pb-3'>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-xl font-bold text-foreground flex items-center gap-3'>
                  <DollarSign className='h-6 w-6 text-primary' />
                  Денежный перевод
                </CardTitle>
                {getStatusBadge(relevantTransfer.status)}
              </div>
            </CardHeader>
            <CardContent className='space-y-6'>
              {/* Счет для оплаты */}
              {relevantTransfer.bill && (
                <div className='space-y-3'>
                  <div className='flex items-center gap-2 text-foreground'>
                    <FileText className='h-5 w-5 text-accent' />
                    <p className='font-semibold'>Счет для оплаты</p>
                  </div>
                  <DocumentViewer
                    documents={[relevantTransfer.bill]}
                    showTemplates={false}
                    simplifiedView={true}
                  />
                </div>
              )}

              {/* Информация о сумме */}
              {relevantTransfer.amount && (
                <div className='bg-gradient-to-r from-muted/30 to-accent/10 rounded-lg p-6 border border-accent/20'>
                  <p className='text-sm text-muted-foreground mb-2'>Сумма перевода</p>
                  <p className='text-3xl font-bold text-foreground'>
                    {formatCurrency(relevantTransfer.amount)}
                  </p>
                  <div className='h-1 w-24 bg-primary rounded-full mt-3' />
                </div>
              )}

              {/* Действия в зависимости от роли и статуса */}
              <div className='space-y-3'>
                {isNew && currentUserRole === 'BUYER' && (
                  <>
                    {!relevantTransfer.bill && (
                      <Alert className='bg-muted/30 border-border'>
                        <AlertDescription>
                          Счет для оплаты формируется. Как только счет будет готов, вы сможете его
                          скачать и произвести оплату.
                        </AlertDescription>
                      </Alert>
                    )}
                    <Button
                      onClick={() => handleMarkAsSent(relevantTransfer.id)}
                      disabled={isPatching}
                      className='w-full'
                      size='lg'>
                      {isPatching ? (
                        <>
                          <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                          Отправка...
                        </>
                      ) : (
                        <>
                          <Send className='h-4 w-4 mr-2' />
                          Отметить, что деньги отправлены
                        </>
                      )}
                    </Button>
                  </>
                )}

                {isSent && currentUserRole === 'ADMIN' && (
                  <Button
                    onClick={() => handleConfirmReceived(relevantTransfer.id)}
                    disabled={isPatching}
                    className='w-full'
                    size='lg'>
                    {isPatching ? (
                      <>
                        <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                        Подтверждение...
                      </>
                    ) : (
                      <>
                        <Check className='h-4 w-4 mr-2' />
                        Подтвердить получение денег
                      </>
                    )}
                  </Button>
                )}

                {isCompleted && (
                  <Alert className='bg-accent/10 border-accent'>
                    <Check className='h-4 w-4 text-accent-foreground' />
                    <AlertDescription className='text-accent-foreground'>
                      Перевод завершен. Деньги успешно получены.
                    </AlertDescription>
                  </Alert>
                )}

                {isNew && currentUserRole === 'ADMIN' && (
                  <Alert>
                    <AlertDescription>Ожидание оплаты от покупателя.</AlertDescription>
                  </Alert>
                )}

                {isSent && currentUserRole === 'BUYER' && (
                  <Alert>
                    <AlertDescription>
                      Ожидание подтверждения получения денег от администратора.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>
        );
      }}
    </QueryHandler>
  );
};

/**
 * Wrapper для использования MoneyTransfer через ActionComponent интерфейс
 */
export const MoneyTransferAction: FC<ActionComponentProps> = ({
  payload,
  userRole,
  onComplete
}) => {
  if (!payload.shareId) return null;
  
  return (
    <MoneyTransfer
      shareId={payload.shareId}
      trancheId={payload.trancheId}
      currentUserRole={userRole}
      onTransferComplete={onComplete}
    />
  );
};
