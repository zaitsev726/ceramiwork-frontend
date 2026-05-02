/**
 * TrancheGroupViewerCard - публичная карточка группы траншей
 *
 * Отображает информацию о группе траншей для неавторизованных пользователей
 * или посетителей, которые не являются участниками проекта.
 */

import { FC } from 'react';
import { TrancheResponse } from '@/clients/projects/steps';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { getTrancheStatusBadgeVariant, getTrancheStatusLabel } from '../constants';
import { TrancheGroupStep } from '../types';
import { formatCurrency, getTrancheGroupIcon } from '../../../core/utils';

interface TrancheGroupViewerCardProps {
  /** Данные группы траншей */
  step: TrancheGroupStep;
  /** Транши в группе */
  tranches: TrancheResponse[];
  /** Индекс группы для отображения */
  groupIndex?: number;
}

export const TrancheGroupViewerCard: FC<TrancheGroupViewerCardProps> = ({
  step,
  tranches,
  groupIndex
}) => {
  // Рассчитываем общий прогресс
  const totalAmount = tranches.reduce((sum, t) => sum + t.amount, 0);
  const completedTranches = tranches.filter(t => t.status === 'COMPLETED').length;
  const progressPercent = tranches.length > 0 ? (completedTranches / tranches.length) * 100 : 0;

  return (
    <Card className='transition-all hover:shadow-md'>
      <CardHeader className='pb-3'>
        <div className='flex items-center gap-3'>
          <div className='bg-primary/10 rounded-lg p-2'>
            {getTrancheGroupIcon('h-5 w-5 text-primary')}
          </div>
          <div className='flex-1'>
            <CardTitle className='text-lg font-semibold text-foreground'>{step.title}</CardTitle>
            {groupIndex !== undefined && (
              <p className='text-sm text-muted-foreground'>Группа траншей #{groupIndex + 1}</p>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className='space-y-4'>
        {/* Прогресс */}
        <div className='space-y-2'>
          <div className='flex items-center justify-between text-sm'>
            <span className='text-muted-foreground'>Прогресс</span>
            <span className='font-medium'>
              {completedTranches} из {tranches.length} траншей
            </span>
          </div>
          <Progress value={progressPercent} className='h-2' />
        </div>

        {/* Общая сумма */}
        <div className='flex items-center justify-between'>
          <span className='text-sm text-muted-foreground'>Общая сумма:</span>
          <span className='font-semibold text-foreground'>{formatCurrency(totalAmount)}</span>
        </div>

        {/* Список траншей (компактный) */}
        {tranches.length > 0 && (
          <div className='space-y-2 pt-2 border-t border-border'>
            <p className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
              Этапы
            </p>
            <div className='grid gap-1.5'>
              {tranches.map((tranche, index) => (
                <TrancheViewerRow key={tranche.id} tranche={tranche} index={index} />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// =============================================================================
// Вспомогательные компоненты
// =============================================================================

interface TrancheViewerRowProps {
  tranche: TrancheResponse;
  index: number;
}

const TrancheViewerRow: FC<TrancheViewerRowProps> = ({ tranche, index }) => {
  const statusLabel = getTrancheStatusLabel(tranche.status);
  const statusVariant = getTrancheStatusBadgeVariant(tranche.status);

  return (
    <div className='flex items-center justify-between text-sm py-1'>
      <div className='flex items-center gap-2 min-w-0'>
        <span className='text-xs text-muted-foreground w-5'>{index + 1}.</span>
        <span className='truncate text-foreground'>{tranche.title}</span>
      </div>
      <Badge variant={statusVariant} className='text-xs ml-2 flex-shrink-0'>
        {statusLabel}
      </Badge>
    </div>
  );
};
