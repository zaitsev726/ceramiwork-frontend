/**
 * getQuickAction - Универсальная функция определения действия
 *
 * Заменяет разрозненные determineXxxQuickAction функции.
 * Использует модульную архитектуру для определения действий.
 */

import { ProjectStepResponse, ProjectStepType, TrancheResponse } from '@/clients/projects/steps';
import { ActViewPreview, InvestmentShareViewPreview } from '@/clients/projects/shares';
import { StepAction, UserRole } from '../core/types';

// Импорт функций определения действий из модулей
import { getLandPlotAction } from '../steps/land-plot';
import { getTrancheGroupAction } from '../steps/tranche-group';
import { getFundraisingAction } from '../steps/fundraising';

/**
 * Контекст для определения действия
 */
export interface QuickActionContext {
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
 * Результат определения действия с метаданными
 */
export interface QuickActionResult {
  /** Действие или null */
  action: StepAction | null;
  /** Тип этапа, для которого определено действие */
  stepType: ProjectStepType | null;
  /** Этап проекта */
  step: ProjectStepResponse | null;
}

/**
 * Определяет приоритетное действие для участника проекта
 *
 * Логика приоритета:
 * 1. LAND_PLOT (priority: 100) - покупка земли обычно первый шаг
 * 2. TRANCHE_GROUP (priority: 50) - основное финансирование
 * 3. FUNDRAISING (priority: 10) - долевой сбор
 *
 * @param context - Контекст с данными проекта
 * @returns Результат с действием и метаданными
 */
export const getQuickAction = (context: QuickActionContext): QuickActionResult => {
  const { steps, shares, currentUserRole, tranches = [], acts = [] } = context;

  // Сортируем этапы по приоритету типа
  const stepPriority: Record<ProjectStepType, number> = {
    [ProjectStepType.LAND_PLOT]: 100,
    [ProjectStepType.TRANCHE_GROUP]: 50,
    [ProjectStepType.FUNDRAISING]: 10
  };

  const sortedSteps = [...steps].sort((a, b) => {
    const priorityA = stepPriority[a.type] ?? 0;
    const priorityB = stepPriority[b.type] ?? 0;
    return priorityB - priorityA;
  });

  // Ищем действие по порядку приоритета
  for (const step of sortedSteps) {
    const stepShares = shares.filter(s => s.stepId === step.id);

    let action: StepAction | null = null;

    switch (step.type) {
      case ProjectStepType.LAND_PLOT:
        // Для LAND_PLOT берём первую активную долю
        const landPlotShare = stepShares[0];
        if (landPlotShare) {
          action = getLandPlotAction(landPlotShare, step, currentUserRole);
        }
        break;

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

    // Если нашли действие - возвращаем
    if (action) {
      return {
        action,
        stepType: step.type,
        step
      };
    }
  }

  // Нет действий
  return {
    action: null,
    stepType: null,
    step: null
  };
};

/**
 * Определяет все активные действия для участника
 *
 * @param context - Контекст с данными проекта
 * @returns Массив результатов с действиями
 */
export const getAllQuickActions = (context: QuickActionContext): QuickActionResult[] => {
  const { steps, shares, currentUserRole, tranches = [], acts = [] } = context;
  const results: QuickActionResult[] = [];

  for (const step of steps) {
    const stepShares = shares.filter(s => s.stepId === step.id);

    switch (step.type) {
      case ProjectStepType.LAND_PLOT:
        const landPlotShareInner = stepShares[0];
        if (landPlotShareInner) {
          const action = getLandPlotAction(landPlotShareInner, step, currentUserRole);
          if (action) {
            results.push({ action, stepType: step.type, step });
          }
        }
        break;

      case ProjectStepType.TRANCHE_GROUP:
        const trancheAction = getTrancheGroupAction({
          shares: stepShares,
          tranches,
          acts,
          steps,
          currentUserRole
        });
        if (trancheAction) {
          results.push({ action: trancheAction, stepType: step.type, step });
        }
        break;

      case ProjectStepType.FUNDRAISING:
        // Собираем все действия для всех долей в fundraising
        for (const share of stepShares) {
          const action = getFundraisingAction({
            share,
            step,
            currentUserRole
          });
          if (action) {
            results.push({ action, stepType: step.type, step });
          }
        }
        break;
    }
  }

  return results;
};
