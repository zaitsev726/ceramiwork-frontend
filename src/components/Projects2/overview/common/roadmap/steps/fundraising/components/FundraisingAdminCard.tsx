/**
 * FundraisingAdminCard - административная карточка долевого сбора
 */

import { FC } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { InvestmentShareStatus, InvestmentShareViewPreview } from '@/clients/projects/shares';
import { FundraisingStep } from '../types';
import { FUNDRAISING_META } from '../constants';

interface FundraisingAdminCardProps {
  /** Данные этапа */
  step: FundraisingStep;
  /** Доли в этом этапе */
  shares: InvestmentShareViewPreview[];
  /** Обработчик редактирования */
  onEdit?: () => void;
  /** Обработчик удаления */
  onDelete?: () => void;
}

export const FundraisingAdminCard: FC<FundraisingAdminCardProps> = ({
  step,
  shares,
  onEdit,
  onDelete
}) => {
  // Статистика по долям
  const totalShares = shares.length;
  const completedShares = shares.filter(s => s.status === InvestmentShareStatus.COMPLETED).length;
  const totalAmount = shares.reduce((sum, s) => sum + (s.amount ?? 0), 0);
  const completedAmount = shares
    .filter(s => s.status === InvestmentShareStatus.COMPLETED)
    .reduce((sum, s) => sum + (s.amount ?? 0), 0);
  const progressPercent = totalAmount > 0 ? (completedAmount / totalAmount) * 100 : 0;

  return (
    <Card className='transition-all hover:shadow-lg'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-xl font-semibold text-foreground flex items-center gap-2'>
            <span className='text-2xl'>{FUNDRAISING_META.icon}</span>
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
            <span className='font-medium text-foreground'>{FUNDRAISING_META.label}</span>
          </div>

          {/* Прогресс сбора */}
          <div className='space-y-2'>
            <div className='flex items-center justify-between text-sm'>
              <span className='text-muted-foreground'>Прогресс сбора</span>
              <span className='font-medium'>
                {completedShares} из {totalShares} долей
              </span>
            </div>
            <Progress value={progressPercent} className='h-2' />
          </div>

          {/* Сумма */}
          <div className='flex justify-between items-center'>
            <span className='text-muted-foreground'>Собрано / Всего:</span>
            <span className='font-semibold text-foreground'>
              {completedAmount.toLocaleString('ru-RU')} / {totalAmount.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          {/* Статусы долей */}
          <div className='pt-3 border-t border-border'>
            <p className='text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2'>
              Статусы долей
            </p>
            <div className='flex flex-wrap gap-2'>
              <ShareStatusBadge
                shares={shares}
                status={InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN}
                label='Ожидает подписи админа'
              />
              <ShareStatusBadge
                shares={shares}
                status={InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER}
                label='Ожидает подписи клиента'
              />
              <ShareStatusBadge
                shares={shares}
                status={InvestmentShareStatus.AWAITING_MONEY}
                label='Ожидает оплаты'
              />
              <ShareStatusBadge
                shares={shares}
                status={InvestmentShareStatus.IN_PROGRESS}
                label='В процессе'
              />
              <ShareStatusBadge
                shares={shares}
                status={InvestmentShareStatus.COMPLETED}
                label='Завершено'
              />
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

interface ShareStatusBadgeProps {
  shares: InvestmentShareViewPreview[];
  status: InvestmentShareStatus;
  label: string;
}

const ShareStatusBadge: FC<ShareStatusBadgeProps> = ({ shares, status, label }) => {
  const count = shares.filter(s => s.status === status).length;
  if (count === 0) return null;

  return (
    <Badge variant='outline' className='text-xs'>
      {label}: {count}
    </Badge>
  );
};
