/**
 * Types for TRANCHE_GROUP step module
 */

import { ProjectStepResponse, TrancheGroupStepStatus, TrancheResponse } from '@/clients/projects/steps';
import { ActViewPreview, InvestmentShareViewPreview } from '@/clients/projects/shares';

/**
 * Расширенный тип этапа TRANCHE_GROUP
 */
export interface TrancheGroupStep extends ProjectStepResponse {
  status?: TrancheGroupStepStatus;
  tranches?: TrancheResponse[];
}

/**
 * Расширенный тип доли для TRANCHE_GROUP
 */
export type TrancheGroupShare = InvestmentShareViewPreview;

/**
 * Расширенный тип транша с актами
 */
export interface TrancheWithActs extends TrancheResponse {
  acts?: ActViewPreview[];
}

/**
 * Контекст для определения действий траншевой группы
 */
export interface TrancheGroupActionContext {
  share: TrancheGroupShare;
  step?: TrancheGroupStep;
  tranches: TrancheResponse[];
  acts: ActViewPreview[];
}
