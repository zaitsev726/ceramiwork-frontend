/**
 * Types for LAND_PLOT step module
 */

import { ProjectStepResponse } from '@/clients/projects/steps';
import { InvestmentShareViewPreview } from '@/clients/projects/shares';

/**
 * Расширенный тип этапа LAND_PLOT
 */
export interface LandPlotStep extends ProjectStepResponse {
  amount?: number;
}

/**
 * Расширенный тип доли для LAND_PLOT
 */
export type LandPlotShare = InvestmentShareViewPreview;

/**
 * Тип участника (для определения системы ЭДО)
 */
export type ParticipationType = 'INDIVIDUAL' | 'LEGAL';
