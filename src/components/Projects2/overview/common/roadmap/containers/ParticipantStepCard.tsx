/**
 * ParticipantStepCard - Универсальный рендерер этапов для режима участника
 *
 * Автоматически определяет тип этапа и рендерит соответствующий
 * Participant компонент из зарегистрированного модуля.
 */

import { FC } from 'react';
import { ProjectStepResponse } from '@/clients/projects/steps';
import { InvestmentShareViewPreview } from '@/clients/projects/shares';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { getStepModule } from '../core/StepRegistry';
import { UserRole } from '../core/types';

// =============================================================================
// Types
// =============================================================================

interface ParticipantStepCardProps {
  /** Этап проекта */
  step: ProjectStepResponse;
  /** Доли участника для этого этапа */
  shares: InvestmentShareViewPreview[];
  /** Роль пользователя */
  userRole: UserRole;
  /** Дополнительные пропсы для конкретного типа этапа */
  additionalProps?: Record<string, any>;
}

// =============================================================================
// Component
// =============================================================================

/**
 * Универсальная карточка этапа для участника
 *
 * Использует StepRegistry для определения нужного компонента.
 *
 * @example
 * ```tsx
 * <ParticipantStepCard
 *   step={step}
 *   shares={userShares}
 *   userRole="BUYER"
 * />
 * ```
 */
export const ParticipantStepCard: FC<ParticipantStepCardProps> = ({
  step,
  shares,
  userRole,
  additionalProps = {}
}) => {
  // Получаем модуль этапа из реестра
  const module = getStepModule(step.type);

  // Если модуль не найден - показываем ошибку
  if (!module) {
    return (
      <Card className='border-destructive'>
        <CardContent className='py-8'>
          <div className='flex items-center gap-3 text-destructive'>
            <AlertTriangle className='h-5 w-5' />
            <div>
              <p className='font-semibold'>Неизвестный тип этапа</p>
              <p className='text-sm'>Модуль для типа "{step.type}" не зарегистрирован</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Получаем компонент участника из модуля
  const ParticipantComponent = module.components.Participant;

  // Рендерим компонент с соответствующими пропсами
  return (
    <ParticipantComponent step={step} shares={shares} userRole={userRole} {...additionalProps} />
  );
};
