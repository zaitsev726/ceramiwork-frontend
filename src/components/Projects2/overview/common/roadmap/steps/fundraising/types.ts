/**
 * Types for FUNDRAISING step module
 */

import { ProjectStepResponse } from '@/clients/projects/steps';
import { InvestmentShareViewPreview } from '@/clients/projects/shares';

/**
 * Тип этапа FUNDRAISING (долевой сбор)
 * Используем ProjectStepResponse напрямую - проверка типа делается в runtime
 */
export type FundraisingStep = ProjectStepResponse;

/**
 * Доля в долевом сборе
 */
export type FundraisingShare = InvestmentShareViewPreview;

/**
 * Контекст для определения действия в fundraising
 */
export interface FundraisingActionContext {
  /** Доля */
  share: FundraisingShare;
  /** Этап */
  step?: ProjectStepResponse;
}
