/**
 * useStepAction - Hook для определения приоритетного действия
 *
 * Универсальный hook, который определяет какое действие должен выполнить
 * пользователь на основе состояния проекта и его роли.
 *
 * Заменяет разрозненные determineXxxQuickAction функции.
 */

import { useMemo } from 'react';
import { ProjectStepResponse, ProjectStepType, TrancheResponse } from '@/clients/projects/steps';
import { ActViewPreview, InvestmentShareViewPreview } from '@/clients/projects/shares';
import { StepAction, UserRole } from '../types';
import { STEP_TYPE_PRIORITY } from '../constants';

// Импорт функций определения действий из модулей
import { getLandPlotAction } from '../../steps/land-plot';
import { getTrancheGroupAction } from '../../steps/tranche-group';
import { getFundraisingAction } from '../../steps/fundraising';

/**
 * Контекст для определения действия
 */
export interface UseStepActionParams {
  /** Этапы проекта */
  steps: ProjectStepResponse[];
  /** Доли участника */
  shares: InvestmentShareViewPreview[];
  /** Роль пользователя */
  currentUserRole: UserRole;
  /** Транши (для TRANCHE_GROUP проектов) */
  tranches?: TrancheResponse[];
  /** Акты (для TRANCHE_GROUP проектов) */
  acts?: ActViewPreview[];
}

/**
 * Результат определения действия
 */
export interface UseStepActionResult {
  /** Приоритетное действие или null */
  action: StepAction | null;
  /** Тип этапа, для которого определено действие */
  stepType: ProjectStepType | null;
  /** Этап проекта */
  step: ProjectStepResponse | null;
  /** Все доступные действия (отсортированные по приоритету) */
  allActions: Array<{
    action: StepAction;
    stepType: ProjectStepType;
    step: ProjectStepResponse;
  }>;
}

/**
 * Hook для определения приоритетного действия участника проекта
 *
 * Логика приоритета:
 * 1. LAND_PLOT (priority: 100) - покупка земли обычно первый шаг
 * 2. TRANCHE_GROUP (priority: 50) - основное финансирование
 * 3. FUNDRAISING (priority: 10) - долевой сбор
 *
 * @example
 * ```tsx
 * const { action, step } = useStepAction({
 *   steps,
 *   shares,
 *   currentUserRole: 'BUYER',
 *   tranches,
 *   acts
 * });
 *
 * if (action) {
 *   const { ActionComponent } = action;
 *   return <ActionComponent {...action.payload} />;
 * }
 * ```
 */
export const useStepAction = (params: UseStepActionParams): UseStepActionResult => {
  const { steps, shares, currentUserRole, tranches = [], acts = [] } = params;

  return useMemo(() => {
    // Сортируем этапы по приоритету типа
    const sortedSteps = [...steps].sort((a, b) => {
      const priorityA = STEP_TYPE_PRIORITY[a.type] ?? 0;
      const priorityB = STEP_TYPE_PRIORITY[b.type] ?? 0;
      return priorityB - priorityA;
    });

    const allActions: Array<{
      action: StepAction;
      stepType: ProjectStepType;
      step: ProjectStepResponse;
    }> = [];

    // Собираем все действия со всех этапов
    for (const step of sortedSteps) {
      const stepShares = shares.filter(s => s.stepId === step.id);

      let action: StepAction | null = null;

      switch (step.type) {
        case ProjectStepType.LAND_PLOT: {
          // Для LAND_PLOT берём первую активную долю
          const landPlotShare = stepShares[0];
          if (landPlotShare) {
            action = getLandPlotAction(landPlotShare, step, currentUserRole);
          }
          break;
        }

        case ProjectStepType.TRANCHE_GROUP:
          action = getTrancheGroupAction({
            shares: stepShares,
            tranches,
            acts,
            steps,
            currentUserRole
          });
          break;

        case ProjectStepType.FUNDRAISING:
          // Для FUNDRAISING ищем первую долю с активным действием
          for (const share of stepShares) {
            action = getFundraisingAction({
              share,
              step,
              currentUserRole
            });
            if (action) break;
          }
          break;
      }

      // Если нашли действие - добавляем в список
      if (action) {
        allActions.push({
          action,
          stepType: step.type,
          step
        });
      }
    }

    // Приоритетное действие - первое в списке
    const topAction = allActions[0] ?? null;

    return {
      action: topAction?.action ?? null,
      stepType: topAction?.stepType ?? null,
      step: topAction?.step ?? null,
      allActions
    };
  }, [steps, shares, currentUserRole, tranches, acts]);
};

/**
 * Hook для получения всех доступных действий (без ограничения по приоритету)
 *
 * @example
 * ```tsx
 * const allActions = useAllStepActions({ steps, shares, currentUserRole });
 *
 * return (
 *   <div>
 *     {allActions.map(({ action, step }) => (
 *       <ActionCard key={step.id} action={action} />
 *     ))}
 *   </div>
 * );
 * ```
 */
export const useAllStepActions = (params: UseStepActionParams) => {
  const { allActions } = useStepAction(params);
  return allActions;
};
