/**
 * QuickActionCard - Карточка быстрого действия с загрузкой данных
 *
 * Оборачивает QuickAction компонент и сам загружает необходимые данные.
 * Используется на странице инвестора для отображения приоритетного действия.
 */

import { FC } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import {
  ProjectStepType,
  useFindAllProjectStepsQuery,
  useFindAllTranchesQuery
} from '@/clients/projects/steps';
import { useFindAllActsQuery, useFindAllInvestmentSharesQuery } from '@/clients/projects/shares';
import { useAppSelector } from '@/store';
import { Roles } from '@/store/auth/types';
import { QuickAction } from './QuickAction';
import { UserRole } from '../core/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface QuickActionCardProps {
  /** ID проекта */
  projectId: string;
  /** Дополнительные CSS классы */
  className?: string;
}

/**
 * Скелетон для загрузки QuickActionCard
 */
const QuickActionCardSkeleton: FC = () => (
  <Card>
    <CardHeader>
      <div className='flex items-start justify-between'>
        <div className='space-y-2 flex-1'>
          <div className='h-6 w-48 bg-muted animate-pulse rounded' />
          <div className='h-4 w-64 bg-muted animate-pulse rounded' />
        </div>
        <div className='h-6 w-24 bg-muted animate-pulse rounded' />
      </div>
    </CardHeader>
    <CardContent>
      <div className='h-20 w-full bg-muted animate-pulse rounded' />
    </CardContent>
  </Card>
);

/**
 * QuickActionCard - самостоятельный компонент быстрого действия
 *
 * Загружает все необходимые данные (этапы, доли, транши, акты)
 * и передает их в QuickAction для определения приоритетного действия.
 *
 * @example
 * ```tsx
 * <QuickActionCard projectId="123" />
 * ```
 */
export const QuickActionCard: FC<QuickActionCardProps> = ({ projectId, className }) => {
  // Определяем роль пользователя
  const authUserPreview = useAppSelector(state => state.auth.authUserPreview);
  const currentUserRole: UserRole = authUserPreview?.roles === Roles.ADMIN ? 'ADMIN' : 'BUYER';

  // Загружаем этапы проекта
  const stepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({ projectId, pageNum: 0, pageSize: 100 })
  );

  return (
    <QueryHandler {...stepsQuery} loadingComponent={<QuickActionCardSkeleton />}>
      {stepsData => {
        const steps = stepsData.data;
        const stepIds = steps.map(s => s.id);

        // Проверяем есть ли траншевые этапы
        const hasTrancheGroup = steps.some(s => s.type === ProjectStepType.TRANCHE_GROUP);
        const trancheGroupStep = steps.find(s => s.type === ProjectStepType.TRANCHE_GROUP);

        return (
          <QuickActionCardWithShares
            projectId={projectId}
            steps={steps}
            stepIds={stepIds}
            currentUserRole={currentUserRole}
            hasTrancheGroup={hasTrancheGroup}
            trancheGroupStepId={trancheGroupStep?.id}
            className={className}
          />
        );
      }}
    </QueryHandler>
  );
};

interface QuickActionCardWithSharesProps {
  projectId: string;
  steps: any[];
  stepIds: string[];
  currentUserRole: UserRole;
  hasTrancheGroup: boolean;
  trancheGroupStepId?: string;
  className?: string;
}

/**
 * Вложенный компонент для загрузки долей
 */
const QuickActionCardWithShares: FC<QuickActionCardWithSharesProps> = ({
  projectId,
  steps,
  stepIds,
  currentUserRole,
  hasTrancheGroup,
  trancheGroupStepId,
  className
}) => {
  // Загружаем доли участника
  const sharesQuery = useWrappedRTKQuery(
    useFindAllInvestmentSharesQuery({ stepsIds: stepIds, pageNum: 0, pageSize: 100 })
  );

  return (
    <QueryHandler {...sharesQuery} loadingComponent={<QuickActionCardSkeleton />}>
      {sharesData => {
        const shares = sharesData.data;

        // Если есть траншевая группа - загружаем транши и акты
        if (hasTrancheGroup && trancheGroupStepId) {
          return (
            <QuickActionCardWithTranches
              projectId={projectId}
              steps={steps}
              shares={shares}
              currentUserRole={currentUserRole}
              trancheGroupStepId={trancheGroupStepId}
              className={className}
            />
          );
        }

        // Для простых проектов - рендерим QuickAction
        return (
          <QuickAction
            steps={steps}
            shares={shares}
            currentUserRole={currentUserRole}
            className={className}
          />
        );
      }}
    </QueryHandler>
  );
};

interface QuickActionCardWithTranchesProps {
  projectId: string;
  steps: any[];
  shares: any[];
  currentUserRole: UserRole;
  trancheGroupStepId: string;
  className?: string;
}

/**
 * Вложенный компонент для загрузки траншей (для траншевых проектов)
 */
const QuickActionCardWithTranches: FC<QuickActionCardWithTranchesProps> = ({
  projectId,
  steps,
  shares,
  currentUserRole,
  trancheGroupStepId,
  className
}) => {
  // Загружаем транши (stepId - это ID этапа TRANCHE_GROUP)
  const tranchesQuery = useWrappedRTKQuery(
    useFindAllTranchesQuery({ stepId: trancheGroupStepId, pageNum: 0, pageSize: 100 })
  );

  const tranches = tranchesQuery.data?.data ?? [];
  const tranchesIds = tranches.map(t => t.id);

  // Загружаем акты по ID траншей (только если есть транши)
  const actsQuery = useWrappedRTKQuery(
    useFindAllActsQuery(
      { tranchesIds, pageNum: 0, pageSize: 100 },
      { skip: tranchesIds.length === 0 }
    )
  );

  // Ждём загрузки траншей
  if (tranchesQuery.isLoading) {
    return <QuickActionCardSkeleton />;
  }

  // Ждём загрузки актов (только если есть транши)
  if (tranchesIds.length > 0 && actsQuery.isLoading) {
    return <QuickActionCardSkeleton />;
  }

  const acts = actsQuery.data?.data ?? [];

  return (
    <QuickAction
      steps={steps}
      shares={shares}
      currentUserRole={currentUserRole}
      tranches={tranches}
      acts={acts}
      className={className}
    />
  );
};

export default QuickActionCard;
