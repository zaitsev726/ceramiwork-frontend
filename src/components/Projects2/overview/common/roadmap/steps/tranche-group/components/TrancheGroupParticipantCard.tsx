/**
 * TrancheGroupParticipantCard - Полноценная карточка этапа TRANCHE_GROUP для участника
 *
 * Отображает весь этап группы траншей:
 * - Заголовок этапа
 * - Список траншей с возможностью управления
 * - Автоматически загружает транши через RTK Query
 */

import { FC, useState } from 'react';
import { Building2, CheckCircle, ChevronDown, Loader2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { RoadmapStepCard, RoadmapStepHeader } from '../../../shared/RoadmapStepCard';
import {
  TrancheResponse,
  TrancheStatus,
  useFindAllTranchesQuery,
  usePatchTrancheMutation
} from '@/clients/projects/steps';
import { ExpandableCard } from '../../../shared/ExpandableCard';
import { TrancheCard } from '../../../shared/TrancheCard';
import { MoneyTransfer } from '../../../shared/MoneyTransfer';
import {
  getStepStatusBadgeVariant,
  getStepStatusLabel,
  getTrancheStatusBadgeVariant,
  getTrancheStatusLabel
} from '../constants';
import { TrancheGroupShare, TrancheGroupStep } from '../types';
import { UserRole } from '../../../core/types';
import { ActSigner, DocumentSigner } from '@/components/Projects2/overview/common/roadmap';
import { ParticipantCardProps } from '../../../core/StepRegistry';
import { toast } from 'sonner';
import { formatCurrency, getTrancheGroupIcon } from '../../../core/utils';

// =============================================================================
// Main Component - соответствует ParticipantCardProps
// =============================================================================

/**
 * Карточка этапа TRANCHE_GROUP для участника
 *
 * Автоматически загружает транши и отображает их список
 */
export const TrancheGroupParticipantCard: FC<
  ParticipantCardProps<TrancheGroupStep, TrancheGroupShare>
> = ({ step, shares, userRole }) => {
  // Загружаем транши для этого этапа
  const tranchesQuery = useWrappedRTKQuery(
    useFindAllTranchesQuery({
      stepId: step.id,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...tranchesQuery}>
      {tranchesData => {
        const tranches = tranchesData.data;
        const share = shares[0] || null; // Для TRANCHE_GROUP одна доля на этап

        return (
          <RoadmapStepCard
            title={step.title}
            icon='🏗️'
            statusVariant={step.status ? getStepStatusBadgeVariant(step.status) : undefined}
            statusLabel={step.status ? getStepStatusLabel(step.status) : undefined}>
            <p className='text-sm text-muted-foreground mb-4'>
              Траншевый этап • {tranches.length} {tranches.length === 1 ? 'транш' : 'траншей'}
            </p>

            {/* Подписание главного документа группы траншей */}
            {share?.document?.fileId && (
              <MainDocumentSection documentId={share.document.fileId} currentUserRole={userRole} />
            )}

            <TranchesList
              tranches={tranches}
              shareId={share?.id ?? null}
              currentUserRole={userRole}
            />
          </RoadmapStepCard>
        );
      }}
    </QueryHandler>
  );
};

// =============================================================================
// Секция подписания главного документа
// =============================================================================

interface MainDocumentSectionProps {
  documentId: string;
  currentUserRole: UserRole;
}

const MainDocumentSection: FC<MainDocumentSectionProps> = ({ documentId, currentUserRole }) => {
  const [documentOpen, setDocumentOpen] = useState(true);

  return (
    <div className='mb-6 p-4 bg-primary/5 rounded-lg border border-primary/10'>
      <Collapsible open={documentOpen} onOpenChange={setDocumentOpen}>
        <div className='flex items-center justify-between'>
          <h3 className='text-md font-semibold text-foreground'>
            1. Подписание главного документа
          </h3>
          <CollapsibleTrigger asChild>
            <Button variant='ghost' size='sm' className='gap-2'>
              {documentOpen ? 'Скрыть' : 'Показать'}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  documentOpen ? 'transform rotate-180' : ''
                }`}
              />
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className='mt-3'>
          <DocumentSigner documentId={documentId} currentUserRole={currentUserRole} />
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};

// =============================================================================
// Список траншей
// =============================================================================

interface TranchesListProps {
  tranches: TrancheResponse[];
  shareId: string | null;
  currentUserRole: UserRole;
}

const TranchesList: FC<TranchesListProps> = ({ tranches, shareId, currentUserRole }) => {
  if (tranches.length === 0) {
    return (
      <div className='bg-muted/30 rounded-lg p-6 text-center'>
        <p className='text-muted-foreground'>Транши еще не созданы</p>
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      {tranches.map((tranche, index) => (
        <TrancheParticipantCard
          key={tranche.id}
          tranche={tranche}
          orderNumber={index + 1}
          shareId={shareId}
          currentUserRole={currentUserRole}
        />
      ))}
    </div>
  );
};

// =============================================================================
// Внутренний компонент для отдельного транша
// =============================================================================

interface TrancheParticipantCardProps {
  tranche: TrancheResponse;
  orderNumber: number;
  shareId: string | null;
  currentUserRole: UserRole;
}

const TrancheParticipantCard: FC<TrancheParticipantCardProps> = ({
  tranche,
  orderNumber,
  shareId,
  currentUserRole
}) => {
  const statusLabel = getTrancheStatusLabel(tranche.status);
  const statusVariant = getTrancheStatusBadgeVariant(tranche.status);

  return (
    <ExpandableCard
      collapseButtonText='Свернуть транш'
      expandedCardClassName='shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary'>
      <ExpandableCard.Collapsed>
        <TrancheCollapsedView
          tranche={tranche}
          orderNumber={orderNumber}
          statusLabel={statusLabel}
          statusVariant={statusVariant}
        />
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        <TrancheExpandedView
          tranche={tranche}
          orderNumber={orderNumber}
          shareId={shareId}
          currentUserRole={currentUserRole}
        />
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

// =============================================================================
// Свёрнутое состояние
// =============================================================================

interface TrancheCollapsedViewProps {
  tranche: TrancheResponse;
  orderNumber: number;
  statusLabel: string;
  statusVariant:
    | 'default'
    | 'secondary'
    | 'outline'
    | 'destructive'
    | 'warning'
    | 'info'
    | 'success';
}

const TrancheCollapsedView: FC<TrancheCollapsedViewProps> = ({
  tranche,
  orderNumber,
  statusLabel,
  statusVariant
}) => (
  <RoadmapStepHeader
    title={`Транш ${orderNumber}: ${tranche.title}`}
    icon={getTrancheGroupIcon('h-5 w-5 text-primary')}
    subtitle={formatCurrency(tranche.amount)}
    statusVariant={statusVariant}
    statusLabel={statusLabel}
  />
);

// =============================================================================
// Развёрнутое состояние
// =============================================================================

interface TrancheExpandedViewProps {
  tranche: TrancheResponse;
  orderNumber: number;
  shareId: string | null;
  currentUserRole: UserRole;
}

const TrancheExpandedView: FC<TrancheExpandedViewProps> = ({
  tranche,
  orderNumber,
  shareId,
  currentUserRole
}) => (
  <div className='space-y-6'>
    {/* Информация о транше */}
    <div className='bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-5 border border-primary/10'>
      <TrancheCard tranche={tranche} mode='view' orderNumber={orderNumber} />
    </div>

    {/* Этап 1: Оплата */}
    <PaymentStage tranche={tranche} shareId={shareId} currentUserRole={currentUserRole} />

    {/* Этап 2: Строительство */}
    <BuildingStage tranche={tranche} currentUserRole={currentUserRole} />

    {/* Этап 3: Акт приема-передачи */}
    <AcceptanceStage tranche={tranche} currentUserRole={currentUserRole} />
  </div>
);

// =============================================================================
// Этап 1: Оплата транша
// =============================================================================

interface PaymentStageProps {
  tranche: TrancheResponse;
  shareId: string | null;
  currentUserRole: UserRole;
}

const PaymentStage: FC<PaymentStageProps> = ({ tranche, shareId, currentUserRole }) => (
  <div className='space-y-3'>
    <div className='flex items-center gap-2'>
      <div className='h-2 w-2 rounded-full bg-primary' />
      <h4 className='text-sm font-semibold text-foreground'>1. Оплата транша</h4>
    </div>

    {tranche.status === TrancheStatus.NEW ? (
      <LockedStage message='Этап станет доступен после запуска сбора средств' />
    ) : shareId ? (
      <MoneyTransfer shareId={shareId} trancheId={tranche.id} currentUserRole={currentUserRole} />
    ) : (
      <div className='bg-muted/30 rounded-lg p-3 border border-border/50'>
        <p className='text-sm text-muted-foreground'>
          Доля не найдена. Возможно, вы еще не приобрели долю в этом проекте.
        </p>
      </div>
    )}
  </div>
);

// =============================================================================
// Этап 2: Строительство
// =============================================================================

interface BuildingStageProps {
  tranche: TrancheResponse;
  currentUserRole: UserRole;
}

const BuildingStage: FC<BuildingStageProps> = ({ tranche, currentUserRole }) => {
  const [patchTranche, { isLoading: isPatching }] = usePatchTrancheMutation();

  const handleCompleteBuilding = async () => {
    try {
      await patchTranche({
        trancheId: tranche.id,
        request: {
          status: TrancheStatus.AWAITING_ACCEPTANCE
        }
      }).unwrap();

      toast.success('Строительство завершено', {
        description: 'Теперь доступно подписание акта приема-передачи'
      });
    } catch (error) {
      console.error('Ошибка при завершении строительства:', error);
      toast.error('Ошибка', {
        description: 'Не удалось завершить строительство. Попробуйте позже.'
      });
    }
  };

  return (
    <div className='space-y-3'>
      <div className='flex items-center gap-2'>
        <div className='h-2 w-2 rounded-full bg-accent' />
        <h4 className='text-sm font-semibold text-foreground'>2. Строительство этапа</h4>
      </div>

      {(tranche.status === TrancheStatus.NEW ||
        tranche.status === TrancheStatus.MONEY_COLLECTION) && (
        <LockedStage message='Этап станет доступен после завершения оплаты транша' />
      )}

      {tranche.status === TrancheStatus.BUILDING_IN_PROGRESS &&
        (currentUserRole === 'ADMIN' ? (
          <Button
            onClick={handleCompleteBuilding}
            disabled={isPatching}
            className='w-full shadow-md hover:shadow-lg transition-all duration-300'>
            {isPatching ? (
              <>
                <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                Завершение...
              </>
            ) : (
              <>
                <CheckCircle className='h-4 w-4 mr-2' />
                Завершить строительство этапа
              </>
            )}
          </Button>
        ) : (
          <BuildingInProgressCard trancheTitle={tranche.title} />
        ))}

      {(tranche.status === TrancheStatus.BUILDING_COMPLETED ||
        tranche.status === TrancheStatus.AWAITING_ACCEPTANCE ||
        tranche.status === TrancheStatus.COMPLETED) && (
        <div className='bg-primary/5 rounded-lg p-3 border border-primary/10'>
          <div className='flex items-center gap-2'>
            <CheckCircle className='h-4 w-4 text-primary' />
            <p className='text-sm text-foreground font-medium'>Строительство этапа завершено</p>
          </div>
        </div>
      )}
    </div>
  );
};

// =============================================================================
// Этап 3: Подписание акта
// =============================================================================

interface AcceptanceStageProps {
  tranche: TrancheResponse;
  currentUserRole: UserRole;
}

const AcceptanceStage: FC<AcceptanceStageProps> = ({ tranche, currentUserRole }) => (
  <div className='space-y-3'>
    <div className='flex items-center gap-2'>
      <div className='h-2 w-2 rounded-full bg-accent' />
      <h4 className='text-sm font-semibold text-foreground'>3. Подписание акта приема-передачи</h4>
    </div>

    {(tranche.status === TrancheStatus.NEW ||
      tranche.status === TrancheStatus.MONEY_COLLECTION ||
      tranche.status === TrancheStatus.BUILDING_IN_PROGRESS ||
      tranche.status === TrancheStatus.BUILDING_COMPLETED) && (
      <LockedStage message='Этап станет доступен после завершения строительства' />
    )}

    {(tranche.status === TrancheStatus.AWAITING_ACCEPTANCE ||
      tranche.status === TrancheStatus.COMPLETED) && (
      <ActSigner trancheId={tranche.id} currentUserRole={currentUserRole} />
    )}
  </div>
);

// =============================================================================
// Общие компоненты
// =============================================================================

const LockedStage: FC<{ message: string }> = ({ message }) => (
  <div className='bg-muted/30 rounded-lg p-3 border border-border/50'>
    <div className='flex items-center gap-2'>
      <Lock className='h-4 w-4 text-muted-foreground' />
      <p className='text-sm text-muted-foreground'>{message}</p>
    </div>
  </div>
);

const BuildingInProgressCard: FC<{ trancheTitle: string }> = ({ trancheTitle }) => (
  <div className='bg-gradient-to-br from-accent/10 via-accent/5 to-background rounded-xl p-6 border border-accent/20 shadow-md'>
    <div className='flex items-start gap-4 mb-6'>
      <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center flex-shrink-0 shadow-lg'>
        <Building2 className='h-6 w-6 text-accent-foreground animate-pulse' />
      </div>
      <div className='flex-1'>
        <h3 className='text-xl font-bold text-foreground mb-2'>Строительство в процессе</h3>
        <p className='text-sm text-muted-foreground'>
          Этап: <span className='font-semibold text-foreground'>{trancheTitle}</span>
        </p>
      </div>
    </div>

    <div className='space-y-4 mb-6'>
      <div className='bg-background/50 rounded-lg p-4 border border-border/50'>
        <p className='text-sm text-foreground leading-relaxed'>
          Идут строительные работы по текущему этапу проекта. Вы получите уведомление сразу после
          завершения всех работ.
        </p>
      </div>

      <div className='bg-primary/5 rounded-lg p-4 border border-primary/10'>
        <p className='text-xs font-semibold text-primary mb-2 uppercase tracking-wide'>
          Следующий шаг
        </p>
        <p className='text-sm text-foreground'>
          После завершения строительства вам станет доступно подписание акта приема-передачи работ.
        </p>
      </div>
    </div>

    <div className='space-y-3'>
      <div className='flex items-center justify-between text-xs'>
        <span className='text-muted-foreground'>Прогресс выполнения</span>
        <span className='font-semibold text-accent'>В процессе</span>
      </div>
      <div className='relative h-2 bg-muted rounded-full overflow-hidden'>
        <div
          className='absolute inset-0 bg-gradient-to-r from-accent via-accent/80 to-accent animate-pulse'
          style={{ width: '60%' }}
        />
      </div>
    </div>
  </div>
);
