/**
 * LandPlotParticipantCard - Карточка LAND_PLOT для режима участника
 * 
 * Отображает этап покупки земли с прогрессом подписания,
 * документами и действиями для текущего пользователя.
 */

import { FC, useState } from 'react';
import { Button } from '@/components/ui/button';
import { RoadmapStepCard } from '../../../shared/RoadmapStepCard';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alerts';
import { CheckCircle2, FileText, Info } from 'lucide-react';
import { InvestmentShareStatus, usePatchInvestmentShareMutation } from '@/clients/projects/shares';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';
import { SignatureConfirmDialog } from '../../../shared/SignatureConfirmDialog';
import { MoneyTransfer } from '../../../shared/MoneyTransfer';
import { ParticipantCardProps } from '../../../core/StepRegistry';
import { LandPlotShare, LandPlotStep } from '../types';
import { getEdoSystem, LAND_PLOT_META } from '../constants';
import { formatCurrency, getStatusBadgeVariant, getStatusLabel } from '../../../core/utils';
import { toast } from 'sonner';

/**
 * Карточка этапа LAND_PLOT для участника
 */
export const LandPlotParticipantCard: FC<ParticipantCardProps<LandPlotStep, LandPlotShare>> = ({
  step,
  shares,
  userRole
}) => {
  // Для LAND_PLOT всегда одна доля на этап
  const share = shares[0];

  if (!share) {
    return (
      <Alert>
        <AlertDescription>Доля для этапа не найдена</AlertDescription>
      </Alert>
    );
  }

  return <LandPlotParticipantCardContent step={step} share={share} userRole={userRole} />;
};

interface ContentProps {
  step: LandPlotStep;
  share: LandPlotShare;
  userRole: 'ADMIN' | 'BUYER';
}

const LandPlotParticipantCardContent: FC<ContentProps> = ({ step, share, userRole }) => {
  const [showAdminConfirmDialog, setShowAdminConfirmDialog] = useState(false);
  const [showBuyerConfirmDialog, setShowBuyerConfirmDialog] = useState(false);
  const [patchShare, { isLoading: isPatchingShare }] = usePatchInvestmentShareMutation();

  const documentId = share.document?.fileId;
  const documentName = share.document?.fileNameData
    ? `${share.document.fileNameData.name}.${share.document.fileNameData.extension}`
    : 'Договор покупки земли';

  // Прогресс подписания (2 шага)
  const getProgress = () => {
    if (share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN) return 0;
    if (share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER) return 50;
    return 100;
  };

  // От кого ждем действие
  const getWaitingFor = () => {
    if (share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN) {
      return 'Контрагент (внешняя ЭДО)';
    }
    if (share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER) {
      return userRole === 'BUYER' ? 'Вы' : 'Покупатель';
    }
    return null;
  };

  const edoSystem = getEdoSystem(share.participant?.participationType);

  // Обработчики подтверждения
  const handleAdminConfirm = async () => {
    try {
      await patchShare({
        investmentShareId: share.id,
        request: { status: InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER }
      }).unwrap();

      toast.success('Подпись подтверждена', {
        description: 'Ожидается подпись покупателя'
      });
      setShowAdminConfirmDialog(false);
    } catch (error) {
      console.error('Ошибка подтверждения подписи:', error);
      toast.error('Ошибка', {
        description: 'Не удалось подтвердить подпись. Попробуйте позже.'
      });
    }
  };

  const handleBuyerConfirm = async () => {
    try {
      await patchShare({
        investmentShareId: share.id,
        request: { status: InvestmentShareStatus.AWAITING_MONEY }
      }).unwrap();

      toast.success('Подпись подтверждена', {
        description: 'Переход к оплате'
      });
      setShowBuyerConfirmDialog(false);
    } catch (error) {
      console.error('Ошибка подтверждения подписи:', error);
      toast.error('Ошибка', {
        description: 'Не удалось подтвердить подпись. Попробуйте позже.'
      });
    }
  };

  const statusVariant = getStatusBadgeVariant(share.status);
  const statusLabel = getStatusLabel(share.status);
  const progress = getProgress();
  const waitingFor = getWaitingFor();

  const canAdminConfirm =
    userRole === 'ADMIN' && share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN;

  const canBuyerConfirm =
    userRole === 'BUYER' &&
    share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER;

  const isAwaitingMoney = share.status === InvestmentShareStatus.AWAITING_MONEY;

  return (
    <>
      <RoadmapStepCard
        title={step.title}
        icon={LAND_PLOT_META.icon}
        statusVariant={statusVariant}
        statusLabel={statusLabel}>
        {/* Информация */}
        <div className='space-y-2'>
          <div className='flex justify-between items-center'>
            <span className='text-muted-foreground'>Стоимость земли:</span>
            <span className='font-semibold text-foreground text-lg'>
              {formatCurrency(step.amount)}
            </span>
          </div>
        </div>

        {/* Прогресс-бар */}
        {!isAwaitingMoney && (
          <div className='space-y-2'>
            <div className='flex justify-between text-sm'>
              <span className='text-muted-foreground'>Прогресс подписания:</span>
              <span className='font-medium text-foreground'>{progress}%</span>
            </div>
            <Progress value={progress} className='h-2' />
            <div className='flex justify-between text-xs text-muted-foreground'>
              <span>Подпись контрагента</span>
              <span>Ваша подпись</span>
            </div>
          </div>
        )}

        {/* Ожидание действия */}
        {waitingFor && !isAwaitingMoney && (
          <Alert className='bg-amber-50 border-amber-200'>
            <Info className='h-4 w-4 text-amber-600' />
            <AlertDescription className='text-amber-900'>
              <span className='font-medium'>Ожидаем действие:</span> {waitingFor}
            </AlertDescription>
          </Alert>
        )}

        {/* Документ */}
        <div className='p-4 bg-muted/50 rounded-md border border-border space-y-3'>
          <div className='flex items-center gap-2'>
            <FileText className='h-5 w-5 text-muted-foreground' />
            <span className='font-medium text-foreground'>Договор покупки земли</span>
          </div>

          {documentId ? (
            <FilePreviewButton
              fileId={documentId}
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

          {canBuyerConfirm && (
            <p className='text-xs text-muted-foreground bg-accent/10 p-2 rounded'>
              💡 Подпишите документ в системе <strong>{edoSystem}</strong>, затем подтвердите здесь
            </p>
          )}
        </div>

        {/* Действия */}
        <div className='space-y-3'>
          {canAdminConfirm && (
            <Button
              onClick={() => setShowAdminConfirmDialog(true)}
              disabled={isPatchingShare}
              className='w-full bg-primary text-primary-foreground'
              size='lg'>
              <CheckCircle2 className='h-5 w-5 mr-2' />
              Подтвердить подпись контрагента
            </Button>
          )}

          {canBuyerConfirm && (
            <Button
              onClick={() => setShowBuyerConfirmDialog(true)}
              disabled={isPatchingShare}
              className='w-full bg-primary text-primary-foreground'
              size='lg'>
              <CheckCircle2 className='h-5 w-5 mr-2' />
              Подтвердить мою подпись
            </Button>
          )}

          {isAwaitingMoney && (
            <div className='space-y-3'>
              <MoneyTransfer shareId={share.id} currentUserRole={userRole} />
            </div>
          )}
        </div>
      </RoadmapStepCard>

      {/* Диалоги подтверждения */}
      <SignatureConfirmDialog
        open={showAdminConfirmDialog}
        onOpenChange={setShowAdminConfirmDialog}
        onConfirm={handleAdminConfirm}
        isLoading={isPatchingShare}
        title='Подтвердить подпись контрагента?'
        description={
          <div className='space-y-2'>
            <p>
              Вы подтверждаете, что документ подписан сторонним контрагентом через внешнюю систему
              ЭДО?
            </p>
            <p className='text-sm text-muted-foreground'>
              После подтверждения покупатель получит уведомление о необходимости подписания.
            </p>
          </div>
        }
      />

      <SignatureConfirmDialog
        open={showBuyerConfirmDialog}
        onOpenChange={setShowBuyerConfirmDialog}
        onConfirm={handleBuyerConfirm}
        isLoading={isPatchingShare}
        title='Подтвердить вашу подпись?'
        description={
          <div className='space-y-2'>
            <p>Вы подтверждаете, что подписали документ в системе {edoSystem}?</p>
            <p className='text-sm text-muted-foreground'>
              После подтверждения начнется процесс оплаты.
            </p>
          </div>
        }
      />
    </>
  );
};
