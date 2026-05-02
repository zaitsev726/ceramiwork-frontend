import { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2 } from 'lucide-react';
import { TrancheResponse } from '@/clients/projects/steps';
import { formatCurrency } from '../core/utils';

interface TrancheCardProps {
  tranche: TrancheResponse;
  mode: 'view' | 'edit';
  orderNumber?: number;
  onEdit?: (trancheId: string) => void;
  onDelete?: (trancheId: string) => void;
}

/**
 * Карточка транша
 * Отображает информацию о транше с возможностью редактирования/удаления
 */
export const TrancheCard: FC<TrancheCardProps> = ({
  tranche,
  mode,
  orderNumber,
  onEdit,
  onDelete
}) => {
  const getStatusBadge = (status: string) => {
    const statusConfig: Record<
      string,
      { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }
    > = {
      NEW: { label: 'Новый', variant: 'secondary' },
      MONEY_COLLECTION: { label: 'Сбор средств', variant: 'default' },
      BUILDING_IN_PROGRESS: { label: 'Строительство', variant: 'default' },
      BUILDING_COMPLETED: { label: 'Строительство завершено', variant: 'outline' },
      AWAITING_ACCEPTANCE: { label: 'Ожидание акта', variant: 'secondary' },
      COMPLETED: { label: 'Завершен', variant: 'outline' }
    };

    const config = statusConfig[status] || { label: status, variant: 'secondary' };

    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <Card className='transition-all hover:shadow-lg border-l-4 border-l-primary'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            {orderNumber && (
              <div className='flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold'>
                {orderNumber}
              </div>
            )}
            <CardTitle className='text-lg font-semibold text-foreground'>{tranche.title}</CardTitle>
          </div>
          <div className='flex items-center gap-2'>
            {getStatusBadge(tranche.status)}
            {mode === 'edit' && (
              <>
                {onEdit && (
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => onEdit(tranche.id)}
                    className='hover:bg-accent'>
                    <Edit className='h-4 w-4' />
                  </Button>
                )}
                {onDelete && (
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => onDelete(tranche.id)}
                    className='hover:bg-destructive hover:text-destructive-foreground'>
                    <Trash2 className='h-4 w-4' />
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className='flex justify-between items-center'>
          <span className='text-muted-foreground'>Сумма транша:</span>
          <span className='font-semibold text-foreground text-lg'>
            {formatCurrency(tranche.amount)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};
