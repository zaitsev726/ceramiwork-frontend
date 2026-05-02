/**
 * FundraisingParticipantCard - карточка доли для участника в долевом сборе
 */

import { FC } from 'react';
import { CheckCircle, Clock, DollarSign } from 'lucide-react';
import { RoadmapStepHeader } from '../../../shared/RoadmapStepCard';
import { InvestmentShareStatus } from '@/clients/projects/shares';
import { ExpandableCard } from '../../../shared/ExpandableCard';
import { DocumentSigner } from '../../../shared/DocumentSigner';
import { MoneyTransfer } from '../../../shared/MoneyTransfer';
import { UserRole } from '../../../core/types';
import { FundraisingShare } from '../types';
import { getStatusBadgeVariant, getStatusLabel } from '../../../core/utils';

interface FundraisingParticipantCardProps {
  /** Доля участника */
  share: FundraisingShare;
  /** Роль пользователя */
  currentUserRole: UserRole;
}

export const FundraisingParticipantCard: FC<FundraisingParticipantCardProps> = ({
  share,
  currentUserRole
}) => {
  const statusVariant = getStatusBadgeVariant(share.status);
  const statusLabel = getStatusLabel(share.status);

  return (
    <ExpandableCard
      collapseButtonText="Свернуть долю"
      expandedCardClassName="shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary"
    >
      <ExpandableCard.Collapsed>
        <RoadmapStepHeader
          title={`Доля №${share.publicId}`}
          icon={<DollarSign className="h-5 w-5 text-primary" />}
          subtitle={`${share.amount?.toLocaleString('ru-RU') ?? 0} ₽`}
          statusVariant={statusVariant}
          statusLabel={statusLabel}
        />
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        <div className="space-y-6">
          {/* Информация о доле */}
          <ShareInfo share={share} />

          {/* Этап 1: Подписание договора */}
          <SigningStage share={share} currentUserRole={currentUserRole} />

          {/* Этап 2: Оплата */}
          <PaymentStage share={share} currentUserRole={currentUserRole} />
        </div>
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

// =============================================================================
// Вспомогательные компоненты
// =============================================================================

interface ShareInfoProps {
  share: FundraisingShare;
}

const ShareInfo: FC<ShareInfoProps> = ({ share }) => (
  <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-5 border border-primary/10">
    <div className="grid gap-3">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">Номер доли</span>
        <span className="font-medium">№{share.publicId}</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">Стоимость</span>
        <span className="font-semibold text-lg">
          {share.amount?.toLocaleString('ru-RU') ?? 0} ₽
        </span>
      </div>
    </div>
  </div>
);

interface SigningStageProps {
  share: FundraisingShare;
  currentUserRole: UserRole;
}

const SigningStage: FC<SigningStageProps> = ({ share, currentUserRole }) => {
  const isSigningPhase =
    share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN ||
    share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER;
  const isSigningComplete =
    share.status === InvestmentShareStatus.AWAITING_MONEY ||
    share.status === InvestmentShareStatus.IN_PROGRESS ||
    share.status === InvestmentShareStatus.COMPLETED;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className={`h-2 w-2 rounded-full ${isSigningComplete ? 'bg-primary' : 'bg-muted'}`} />
        <h4 className="text-sm font-semibold text-foreground">1. Подписание договора</h4>
      </div>

      {isSigningPhase && share.document?.fileId ? (
        <DocumentSigner
          documentId={share.document.fileId}
          currentUserRole={currentUserRole}
        />
      ) : isSigningComplete ? (
        <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-primary" />
            <p className="text-sm text-foreground font-medium">
              Договор подписан всеми сторонами
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-muted/30 rounded-lg p-3 border border-border/50">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Ожидание формирования договора
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

interface PaymentStageProps {
  share: FundraisingShare;
  currentUserRole: UserRole;
}

const PaymentStage: FC<PaymentStageProps> = ({ share, currentUserRole }) => {
  const isPaymentPhase = share.status === InvestmentShareStatus.AWAITING_MONEY;
  const isPaymentComplete =
    share.status === InvestmentShareStatus.IN_PROGRESS ||
    share.status === InvestmentShareStatus.COMPLETED;
  const isLocked =
    share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN ||
    share.status === InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className={`h-2 w-2 rounded-full ${isPaymentComplete ? 'bg-primary' : 'bg-muted'}`} />
        <h4 className="text-sm font-semibold text-foreground">2. Оплата доли</h4>
      </div>

      {isLocked ? (
        <div className="bg-muted/30 rounded-lg p-3 border border-border/50">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Этап станет доступен после подписания договора
            </p>
          </div>
        </div>
      ) : isPaymentPhase ? (
        <MoneyTransfer
          shareId={share.id}
          currentUserRole={currentUserRole}
        />
      ) : isPaymentComplete ? (
        <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-primary" />
            <p className="text-sm text-foreground font-medium">
              Оплата подтверждена
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
};

// =============================================================================
// Утилиты
// =============================================================================
