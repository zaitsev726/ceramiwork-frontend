/**
 * QuickAction - Компонент быстрого действия
 *
 * Отображает приоритетное действие для пользователя.
 * Использует модульную архитектуру через useStepAction hook.
 */

import { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alerts';
import { Badge } from '@/components/ui/badge';
import { Info, Zap } from 'lucide-react';
import { useStepAction, UseStepActionParams } from '../core/hooks/useStepAction';
import { STEP_TYPE_META } from '../core/constants';

export interface QuickActionProps extends UseStepActionParams {
  /** Дополнительные CSS классы */
  className?: string;
}

/**
 * QuickAction компонент
 *
 * Определяет и отображает приоритетное действие для участника проекта.
 *
 * @example
 * ```tsx
 * <QuickAction
 *   steps={steps}
 *   shares={shares}
 *   currentUserRole="BUYER"
 *   tranches={tranches}
 *   acts={acts}
 * />
 * ```
 */
export const QuickAction: FC<QuickActionProps> = ({
  steps,
  shares,
  currentUserRole,
  tranches,
  acts,
  className
}) => {
  const { action, step, stepType } = useStepAction({
    steps,
    shares,
    currentUserRole,
    tranches,
    acts
  });

  // Нет действий - показываем placeholder
  if (!action || !step || !stepType) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <Info className='h-5 w-5 text-muted-foreground' />
            Нет активных действий
          </CardTitle>
          <CardDescription>На данный момент от вас не требуется никаких действий</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const stepMeta = STEP_TYPE_META[stepType];
  const { ActionComponent } = action;

  return (
    <Card className={className}>
      <CardHeader>
        <div className='flex items-start justify-between'>
          <div className='space-y-1'>
            <CardTitle className='flex items-center gap-2'>
              <Zap className='h-5 w-5 text-yellow-500' />
              {action.title}
            </CardTitle>
            <CardDescription>{action.description}</CardDescription>
          </div>

          <Badge variant='outline' className='shrink-0'>
            {stepMeta.icon} {stepMeta.label}
          </Badge>
        </div>

        {action.instruction && (
          <Alert className='mt-4'>
            <Info className='h-4 w-4' />
            <AlertDescription>{action.instruction}</AlertDescription>
          </Alert>
        )}
      </CardHeader>

      {ActionComponent && (
        <CardContent>
          <ActionComponent payload={action.payload} userRole={currentUserRole} />
        </CardContent>
      )}
    </Card>
  );
};

/**
 * QuickActionCompact - Компактная версия QuickAction
 *
 * Показывает только заголовок и ActionComponent без лишнего оформления
 */
export const QuickActionCompact: FC<QuickActionProps> = ({
  steps,
  shares,
  currentUserRole,
  tranches,
  acts,
  className
}) => {
  const { action } = useStepAction({
    steps,
    shares,
    currentUserRole,
    tranches,
    acts
  });

  if (!action) {
    return null;
  }

  const { ActionComponent } = action;

  return (
    <div className={className}>
      {ActionComponent && <ActionComponent payload={action.payload} userRole={currentUserRole} />}
    </div>
  );
};
