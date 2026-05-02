import { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Info, Trash2 } from 'lucide-react';
import { ProjectStepResponse } from '@/clients/projects/steps';
import { STEP_TYPE_META } from '../core/constants';
import { formatCurrency } from '../core/utils';

interface StepCardProps {
  step: ProjectStepResponse & { amount?: number; status?: string };
  mode: 'view' | 'edit';
  onEdit?: (stepId: string) => void;
  onDelete?: (stepId: string) => void;
  hideTypeAndAmount?: boolean;
  hideType?: boolean;
}

/**
 * Карточка этапа проекта
 * Отображает информацию об этапе с возможностью редактирования/удаления
 */
export const StepCard: FC<StepCardProps> = ({
  step,
  mode,
  onEdit,
  onDelete,
  hideTypeAndAmount = false,
  hideType = false
}) => {
  const getStatusBadge = (status?: string) => {
    if (!status) return null;

    const statusConfig: Record<
      string,
      { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }
    > = {
      NEW: { label: 'Новый', variant: 'secondary' },
      IN_PROGRESS: { label: 'В процессе', variant: 'default' },
      AWAITING_MONEY: { label: 'Ожидание оплаты', variant: 'outline' },
      COMPLETED: { label: 'Завершен', variant: 'outline' }
    };

    const config = statusConfig[status] || { label: status, variant: 'secondary' };

    return (
      <Badge variant={config.variant} className='ml-auto'>
        {config.label}
      </Badge>
    );
  };

  const getStepTypeLabel = (type: string) => {
    if (type === 'FUNDRAISING') return 'Долевой сбор средств';
    if (type === 'TRANCHE_GROUP') return 'Группа траншей';
    if (type === 'LAND_PLOT') return 'Покупка земельного участка';
    return type;
  };

  const getStepTypeIcon = (type: string) => {
    if (type === 'FUNDRAISING') return STEP_TYPE_META.FUNDRAISING.icon;
    if (type === 'TRANCHE_GROUP') return STEP_TYPE_META.TRANCHE_GROUP.icon;
    if (type === 'LAND_PLOT') return STEP_TYPE_META.LAND_PLOT.icon;
    return '📋';
  };

  return (
    <Card className='transition-all hover:shadow-lg'>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <CardTitle className='text-xl font-semibold text-foreground flex items-center gap-2'>
            <span className='text-2xl'>{getStepTypeIcon(step.type)}</span>
            {step.title}
          </CardTitle>
          <div className='flex items-center gap-2'>
            {getStatusBadge(step.status)}
            {mode === 'edit' && (
              <>
                {onEdit && (
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => onEdit(step.id)}
                    className='hover:bg-accent'>
                    <Edit className='h-4 w-4' />
                  </Button>
                )}
                {onDelete && (
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => onDelete(step.id)}
                    className='hover:bg-destructive hover:text-destructive-foreground'>
                    <Trash2 className='h-4 w-4' />
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </CardHeader>
      {!hideTypeAndAmount && (
        <CardContent>
          <div className='space-y-4'>
            {/* Базовая информация */}
            <div className='space-y-2'>
              {!hideType && (
                <div className='flex justify-between items-center'>
                  <span className='text-muted-foreground'>Тип:</span>
                  <span className='font-medium text-foreground'>{getStepTypeLabel(step.type)}</span>
                </div>
              )}
              {step.amount !== undefined && (
                <div className='flex justify-between items-center'>
                  <span className='text-muted-foreground'>
                    {step.type === 'LAND_PLOT' ? 'Стоимость земли:' : 'Сумма:'}
                  </span>
                  <span className='font-semibold text-foreground text-lg'>
                    {formatCurrency(step.amount)}
                  </span>
                </div>
              )}
            </div>

            {/* Инструкции для LAND_PLOT */}
            {step.type === 'LAND_PLOT' && mode === 'edit' && (
              <div className='p-3 bg-accent/10 border border-accent/30 rounded-md space-y-2'>
                <div className='flex items-start gap-2'>
                  <Info className='h-4 w-4 text-accent-foreground mt-0.5' />
                  <div className='space-y-1 text-sm'>
                    <p className='font-medium text-accent-foreground'>
                      Инструкции по ручному подписанию:
                    </p>
                    <ul className='list-disc list-inside text-muted-foreground space-y-1'>
                      <li>Передайте документ в компанию-продавец для подписания</li>
                      <li>После получения подтверждения о подписании отметьте это в системе</li>
                      <li>Покупатель подпишет документ в своей системе ЭДО</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
};
