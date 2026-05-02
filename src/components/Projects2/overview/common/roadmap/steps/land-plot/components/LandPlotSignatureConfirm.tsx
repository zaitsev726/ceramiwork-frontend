/**
 * LandPlotSignatureConfirm - Компонент подтверждения подписи для LAND_PLOT
 *
 * Используется в QuickAction и ParticipantRoadmap
 */

import { FC, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alerts';
import { CheckCircle2, FileText, Info } from 'lucide-react';
import { InvestmentShareStatus, usePatchInvestmentShareMutation } from '@/clients/projects/shares';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';
import { SignatureConfirmDialog } from '../../../shared';
import { ActionComponentProps } from '../../../core/types';
import { getEdoSystem } from '../constants';
import { toast } from 'sonner';

interface LandPlotSignatureConfirmProps extends ActionComponentProps {
  /** Тип участника для определения ЭДО */
  participationType?: string;
  /** Название документа */
  documentName?: string;
}

/**
 * Компонент подтверждения подписи LAND_PLOT
 */
export const LandPlotSignatureConfirm: FC<LandPlotSignatureConfirmProps> = ({
  payload,
  userRole,
  onComplete,
  participationType,
  documentName = 'Договор покупки земли'
}) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [patchShare, { isLoading }] = usePatchInvestmentShareMutation();

  const isAdmin = userRole === 'ADMIN';
  const edoSystem = getEdoSystem(participationType);

  const handleConfirm = async () => {
    if (!payload.shareId) return;

    try {
      const nextStatus = isAdmin
        ? InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER
        : InvestmentShareStatus.AWAITING_MONEY;

      await patchShare({
        investmentShareId: payload.shareId,
        request: { status: nextStatus }
      }).unwrap();

      toast.success('Подпись подтверждена', {
        description: isAdmin ? 'Ожидается подпись покупателя' : 'Переход к оплате'
      });

      setShowConfirmDialog(false);
      onComplete?.();
    } catch (error) {
      console.error('Ошибка подтверждения подписи:', error);
      toast.error('Ошибка', {
        description: 'Не удалось подтвердить подпись. Попробуйте позже.'
      });
    }
  };

  return (
    <div className='space-y-4'>
      {/* Документ */}
      <div className='p-4 bg-muted/50 rounded-md border border-border space-y-3'>
        <div className='flex items-center gap-2'>
          <FileText className='h-5 w-5 text-muted-foreground' />
          <span className='font-medium text-foreground'>{documentName}</span>
        </div>

        {payload.documentId ? (
          <FilePreviewButton
            fileId={payload.documentId}
            fileName={documentName}
            variant='outline'
            size='default'
            className='w-full'
          />
        ) : (
          <Alert className='bg-muted/30'>
            <Info className='h-4 w-4' />
            <AlertDescription className='text-sm'>Документ ещё не сгенерирован</AlertDescription>
          </Alert>
        )}

        {/* Подсказка по ЭДО для покупателя */}
        {!isAdmin && (
          <p className='text-xs text-muted-foreground bg-accent/10 p-2 rounded'>
            💡 Подпишите документ в системе <strong>{edoSystem}</strong>, затем подтвердите здесь
          </p>
        )}
      </div>

      {/* Кнопка подтверждения */}
      <Button
        onClick={() => setShowConfirmDialog(true)}
        disabled={isLoading}
        className='w-full bg-primary text-primary-foreground'
        size='lg'>
        <CheckCircle2 className='h-5 w-5 mr-2' />
        {isAdmin ? 'Подтвердить подпись контрагента' : 'Подтвердить мою подпись'}
      </Button>

      {/* Диалог подтверждения */}
      <SignatureConfirmDialog
        open={showConfirmDialog}
        onOpenChange={setShowConfirmDialog}
        onConfirm={handleConfirm}
        isLoading={isLoading}
        title={isAdmin ? 'Подтвердить подпись контрагента?' : 'Подтвердить вашу подпись?'}
        description={
          <div className='space-y-2'>
            <p>
              {isAdmin
                ? 'Вы подтверждаете, что документ подписан сторонним контрагентом через внешнюю систему ЭДО?'
                : `Вы подтверждаете, что подписали документ в системе ${edoSystem}?`}
            </p>
            <p className='text-sm text-muted-foreground'>
              {isAdmin
                ? 'После подтверждения покупатель получит уведомление о необходимости подписания.'
                : 'После подтверждения начнется процесс оплаты.'}
            </p>
          </div>
        }
      />
    </div>
  );
};
