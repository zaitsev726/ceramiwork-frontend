/**
 * TrancheGroupAdminCard - административная карточка группы траншей
 *
 * Использует общий StepCard для отображения этапа в режиме редактирования
 * с дополнительными элементами управления для администратора.
 */

import { FC } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { TrancheResponse } from '@/clients/projects/steps';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  getTrancheStatusBadgeVariant,
  getTrancheStatusLabel,
  TRANCHE_GROUP_META
} from '../constants';
import { TrancheGroupStep } from '../types';
import { formatCurrency } from '../../../core/utils';

interface TrancheGroupAdminCardProps {
  /** Данные группы траншей */
  step: TrancheGroupStep;
  /** Транши в группе */
  tranches: TrancheResponse[];
  /** Индекс группы для отображения номера */
  groupIndex: number;
  /** Обработчик редактирования */
  onEdit?: () => void;
  /** Обработчик удаления */
  onDelete?: () => void;
}

export const TrancheGroupAdminCard: FC<TrancheGroupAdminCardProps> = ({
  step,
  tranches,
  groupIndex,
  onEdit,
  onDelete
}) => {
  return (
    <Card className='transition-all hover:shadow-lg'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-xl font-semibold text-foreground flex items-center gap-2'>
            <span className='text-2xl'>{TRANCHE_GROUP_META.icon}</span>
            {step.title}
          </CardTitle>
          <div className='flex items-center gap-2'>
            {onEdit && (
              <Button variant='ghost' size='icon' onClick={onEdit} className='hover:bg-accent'>
                <Edit className='h-4 w-4' />
              </Button>
            )}
            {onDelete && (
              <Button
                variant='ghost'
                size='icon'
                onClick={onDelete}
                className='hover:bg-destructive hover:text-destructive-foreground'>
                <Trash2 className='h-4 w-4' />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          {/* Тип этапа */}
          <div className='flex justify-between items-center'>
            <span className='text-muted-foreground'>Тип:</span>
            <span className='font-medium text-foreground'>{TRANCHE_GROUP_META.label}</span>
          </div>

          {/* Список траншей */}
          <div className='space-y-2'>
            <h4 className='text-sm font-medium text-foreground'>Транши ({tranches.length})</h4>

            {tranches.length === 0 ? (
              <p className='text-sm text-muted-foreground italic'>Транши не добавлены</p>
            ) : (
              <div className='grid gap-2'>
                {tranches.map((tranche, index) => (
                  <TrancheRow key={tranche.id} tranche={tranche} index={index} />
                ))}
              </div>
            )}
          </div>

          {/* Сумма всех траншей */}
          <div className='pt-3 border-t border-border'>
            <div className='flex items-center justify-between text-sm'>
              <span className='text-muted-foreground'>Общая сумма:</span>
              <span className='font-semibold text-foreground'>
                {formatCurrency(tranches.reduce((sum, t) => sum + t.amount, 0))}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// =============================================================================
// Вспомогательные компоненты
// =============================================================================

interface TrancheRowProps {
  tranche: TrancheResponse;
  index: number;
}

const TrancheRow: FC<TrancheRowProps> = ({ tranche, index }) => {
  const statusLabel = getTrancheStatusLabel(tranche.status);
  const statusVariant = getTrancheStatusBadgeVariant(tranche.status);

  return (
    <div className='flex items-center justify-between p-2 bg-muted/30 rounded-md'>
      <div className='flex items-center gap-2 min-w-0'>
        <span className='text-xs font-medium text-muted-foreground w-6'>#{index + 1}</span>
        <span className='text-sm font-medium truncate'>{tranche.title}</span>
      </div>

      <div className='flex items-center gap-3 flex-shrink-0'>
        <span className='text-sm text-muted-foreground'>{formatCurrency(tranche.amount)}</span>
        <Badge variant={statusVariant} className='text-xs'>
          {statusLabel}
        </Badge>
      </div>
    </div>
  );
};
