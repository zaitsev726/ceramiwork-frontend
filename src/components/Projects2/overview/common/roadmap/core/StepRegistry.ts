/**
 * Step Registry - Единая точка регистрации всех типов этапов
 *
 * Каждый тип этапа регистрирует здесь свой модуль,
 * который содержит логику определения действий и компоненты.
 */

import { FC } from 'react';
import { ProjectStepResponse, ProjectStepType } from '@/clients/projects/steps';
import { InvestmentShareViewPreview } from '@/clients/projects/shares';
import { StepAction, StepMeta, UserRole } from './types';

// ============================================================================
// Step Module Interface
// ============================================================================

/**
 * Props для компонента режима администратора
 */
export interface AdminCardProps<TStep = ProjectStepResponse> {
  step: TStep;
  projectId: string;
  onUpdate?: () => void;
}

/**
 * Props для компонента режима участника
 */
export interface ParticipantCardProps<
  TStep = ProjectStepResponse,
  TShare = InvestmentShareViewPreview
> {
  step: TStep;
  shares: TShare[];
  userRole: UserRole;
}

/**
 * Props для компонента публичного просмотра
 */
export interface ViewerCardProps<TStep = ProjectStepResponse> {
  step: TStep;
}

/**
 * Интерфейс модуля типа этапа
 *
 * Каждый тип этапа (FUNDRAISING, TRANCHE_GROUP, LAND_PLOT)
 * должен реализовать этот интерфейс
 */
export interface StepModule<TStep = ProjectStepResponse, TShare = InvestmentShareViewPreview> {
  /** Тип этапа */
  type: ProjectStepType;

  /** Метаданные (иконка, название, описание) */
  meta: StepMeta;

  /** Приоритет действий этого типа (больше = выше) */
  actionPriority: number;

  /**
   * Определение действия для этапа
   * @returns StepAction если действие требуется, null если нет
   */
  getAction: (share: TShare, step: TStep, role: UserRole) => StepAction | null;

  /** Компоненты для разных режимов отображения */
  components: {
    /** Режим редактирования (админ) */
    Admin: FC<AdminCardProps<TStep>>;

    /** Режим участника (после покупки) */
    Participant: FC<ParticipantCardProps<TStep, TShare>>;

    /** Публичный просмотр (магазин) */
    Viewer: FC<ViewerCardProps<TStep>>;
  };
}

// ============================================================================
// Registry
// ============================================================================

/**
 * Реестр модулей этапов
 * Заполняется при импорте модулей из steps/
 */
const registry = new Map<ProjectStepType, StepModule<any, any>>();

/**
 * Регистрация модуля типа этапа
 */
export const registerStepModule = <TStep, TShare>(module: StepModule<TStep, TShare>): void => {
  registry.set(module.type, module);
};

/**
 * Получение модуля по типу этапа
 */
export const getStepModule = (type: ProjectStepType): StepModule | undefined => {
  return registry.get(type);
};

/**
 * Получение всех зарегистрированных модулей
 */
export const getAllStepModules = (): StepModule[] => {
  return Array.from(registry.values());
};

/**
 * Получение метаданных типа этапа
 */
export const getStepMeta = (type: ProjectStepType): StepMeta | undefined => {
  return registry.get(type)?.meta;
};

// ============================================================================
// Action Resolution
// ============================================================================

/**
 * Определение действия для этапа через реестр
 *
 * Используется в QuickAction и ParticipantRoadmap
 * для единообразного определения действий
 */
export const getStepAction = (
  step: ProjectStepResponse,
  share: InvestmentShareViewPreview,
  role: UserRole
): StepAction | null => {
  const module = getStepModule(step.type);
  if (!module) {
    console.warn(`No module registered for step type: ${step.type}`);
    return null;
  }
  return module.getAction(share, step, role);
};

/**
 * Получение всех действий для списка долей
 * Отсортировано по приоритету (высший первый)
 */
export const getAllActions = (
  steps: ProjectStepResponse[],
  shares: InvestmentShareViewPreview[],
  role: UserRole
): StepAction[] => {
  const actions: StepAction[] = [];

  for (const share of shares) {
    const step = steps.find(s => s.id === share.stepId);
    if (!step) continue;

    const action = getStepAction(step, share, role);
    if (action) {
      actions.push(action);
    }
  }

  // Сортировка по приоритету (убывание)
  return actions.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
};

/**
 * Получение наиболее приоритетного действия
 */
export const getTopAction = (
  steps: ProjectStepResponse[],
  shares: InvestmentShareViewPreview[],
  role: UserRole
): StepAction | null => {
  const actions = getAllActions(steps, shares, role);
  return actions[0] ?? null;
};
