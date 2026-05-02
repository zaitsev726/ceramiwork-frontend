/**
 * FundraisingViewerCard - публичная карточка долевого сбора
 */

import { FC } from 'react';
import { DollarSign, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { InvestmentShareStatus, InvestmentShareViewPreview } from '@/clients/projects/shares';
import { FundraisingStep } from '../types';
import { FUNDRAISING_META } from '../constants';
import { formatCurrency } from '../../../core/utils';

interface FundraisingViewerCardProps {
  /** Данные этапа */
  step: FundraisingStep;
  /** Доли в этом этапе (публичные данные) */
  shares?: InvestmentShareViewPreview[];
  /** Общее количество долей */
  totalShares?: number;
  /** Количество проданных долей */
  soldShares?: number;
  /** Целевая сумма */
  targetAmount?: number;
  /** Собранная сумма */
  collectedAmount?: number;
}

export const FundraisingViewerCard: FC<FundraisingViewerCardProps> = ({
  step,
  shares = [],
  totalShares,
  soldShares,
  targetAmount,
  collectedAmount
}) => {
  // Рассчитываем статистику из shares если не предоставлена напрямую
  const total = totalShares ?? shares.length;
  const sold =
    soldShares ??
    shares.filter(
      s =>
        s.status === InvestmentShareStatus.COMPLETED ||
        s.status === InvestmentShareStatus.IN_PROGRESS
    ).length;
  const target = targetAmount ?? shares.reduce((sum, s) => sum + (s.amount ?? 0), 0);
  const collected =
    collectedAmount ??
    shares
      .filter(
        s =>
          s.status === InvestmentShareStatus.COMPLETED ||
          s.status === InvestmentShareStatus.IN_PROGRESS
      )
      .reduce((sum, s) => sum + (s.amount ?? 0), 0);

  const progressPercent = target > 0 ? (collected / target) * 100 : 0;

  return (
    <Card className='transition-all hover:shadow-md'>
      <CardHeader className='pb-3'>
        <div className='flex items-center gap-3'>
          <div className='bg-primary/10 rounded-lg p-2'>
            <DollarSign className='h-5 w-5 text-primary' />
          </div>
          <div className='flex-1'>
            <CardTitle className='text-xl font-semibold text-foreground'>{step.title}</CardTitle>
            <p className='text-sm text-muted-foreground'>{FUNDRAISING_META.label}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className='space-y-4'>
        {/* Прогресс сбора */}
        <div className='space-y-2'>
          <div className='flex items-center justify-between text-sm'>
            <span className='text-muted-foreground'>Прогресс сбора</span>
            <span className='font-medium'>{Math.round(progressPercent)}%</span>
          </div>
          <Progress value={progressPercent} className='h-2' />
        </div>

        {/* Статистика */}
        <div className='grid grid-cols-2 gap-4'>
          <div className='space-y-1'>
            <p className='text-xs text-muted-foreground uppercase tracking-wide'>Собрано</p>
            <p className='text-lg font-semibold text-foreground'>{formatCurrency(collected)}</p>
          </div>
          <div className='space-y-1'>
            <p className='text-xs text-muted-foreground uppercase tracking-wide'>Цель</p>
            <p className='text-lg font-semibold text-foreground'>{formatCurrency(target)}</p>
          </div>
        </div>

        {/* Доли */}
        <div className='pt-2 border-t border-border'>
          <div className='flex items-center justify-between text-sm'>
            <div className='flex items-center gap-2 text-muted-foreground'>
              <Users className='h-4 w-4' />
              <span>Доли</span>
            </div>
            <span className='font-medium'>
              {sold} из {total} продано
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
