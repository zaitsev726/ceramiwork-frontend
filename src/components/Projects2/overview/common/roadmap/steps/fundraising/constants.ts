/**
 * Constants for FUNDRAISING step module
 */

import { StepMeta } from '../../core/types';

/**
 * Метаданные типа этапа FUNDRAISING
 */
export const FUNDRAISING_META: StepMeta = {
  icon: '💰',
  label: 'Долевой сбор средств',
  description: 'Сбор средств от нескольких участников с выпуском долей'
};

/**
 * Приоритет действий FUNDRAISING (низкий)
 */
export const FUNDRAISING_ACTION_PRIORITY = 10;
