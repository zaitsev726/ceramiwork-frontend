/**
 * Constants for TRANCHE_GROUP step module
 */

import { StepMeta } from '../../core/types';
import { TrancheGroupStepStatus, TrancheStatus } from '@/clients/projects/steps';

/**
 * Метаданные типа этапа TRANCHE_GROUP
 */
export const TRANCHE_GROUP_META: StepMeta = {
  icon: '🏗️',
  label: 'Траншевая группа',
  description: 'Группа траншей с поэтапным финансированием и строительством'
};

/**
 * Приоритет действий TRANCHE_GROUP (средний)
 */
export const TRANCHE_GROUP_ACTION_PRIORITY = 50;

/**
 * Метки статусов траншей
 */
export const TRANCHE_STATUS_LABELS: Record<TrancheStatus, string> = {
  [TrancheStatus.NEW]: 'Не начато',
  [TrancheStatus.MONEY_COLLECTION]: 'Сбор средств',
  [TrancheStatus.BUILDING_IN_PROGRESS]: 'Строительство',
  [TrancheStatus.BUILDING_COMPLETED]: 'Строительство завершено',
  [TrancheStatus.AWAITING_ACCEPTANCE]: 'Ожидает приема',
  [TrancheStatus.COMPLETED]: 'Завершено'
};

/**
 * Варианты badge для статусов траншей
 */
export const TRANCHE_STATUS_BADGES: Record<
  TrancheStatus,
  { variant: 'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success' }
> = {
  [TrancheStatus.NEW]: { variant: 'outline' },
  [TrancheStatus.MONEY_COLLECTION]: { variant: 'warning' },
  [TrancheStatus.BUILDING_IN_PROGRESS]: { variant: 'info' },
  [TrancheStatus.BUILDING_COMPLETED]: { variant: 'success' },
  [TrancheStatus.AWAITING_ACCEPTANCE]: { variant: 'warning' },
  [TrancheStatus.COMPLETED]: { variant: 'secondary' }
};

/**
 * Метки статусов этапа TRANCHE_GROUP
 */
export const STEP_STATUS_LABELS: Record<TrancheGroupStepStatus, string> = {
  [TrancheGroupStepStatus.NEW]: 'Не начато',
  [TrancheGroupStepStatus.IN_PROGRESS]: 'В процессе',
  [TrancheGroupStepStatus.COMPLETED]: 'Завершено'
};

/**
 * Варианты badge для статусов этапа TRANCHE_GROUP
 */
export const STEP_STATUS_BADGES: Record<
  TrancheGroupStepStatus,
  { variant: 'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success' }
> = {
  [TrancheGroupStepStatus.NEW]: { variant: 'outline' },
  [TrancheGroupStepStatus.IN_PROGRESS]: { variant: 'info' },
  [TrancheGroupStepStatus.COMPLETED]: { variant: 'default' }
};

/**
 * Получить метку статуса этапа
 */
export const getStepStatusLabel = (status: TrancheGroupStepStatus): string => {
  return STEP_STATUS_LABELS[status] || status;
};

/**
 * Получить вариант badge для статуса этапа
 */
export const getStepStatusBadgeVariant = (
  status: TrancheGroupStepStatus
): 'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success' => {
  return STEP_STATUS_BADGES[status]?.variant || 'default';
};

/**
 * Получить метку статуса транша
 */
export const getTrancheStatusLabel = (status: TrancheStatus): string => {
  return TRANCHE_STATUS_LABELS[status] || 'Неизвестно';
};

/**
 * Получить вариант badge для статуса транша
 */
export const getTrancheStatusBadgeVariant = (
  status: TrancheStatus
): 'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success' => {
  return TRANCHE_STATUS_BADGES[status]?.variant || 'outline';
};
