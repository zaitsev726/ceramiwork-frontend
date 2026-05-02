import { ProjectStepType } from './ProjectStepType';
import { ProjectTypifiedStepPayload } from './ProjectTypifiedStepPayload';
import { Monetary } from '../Monetary';

/**
 * Payload для создания этапа покупки земельного участка
 */
export interface LandPlotStepPayload extends ProjectTypifiedStepPayload {
  /** Тип этапа (всегда LAND_PLOT) */
  type: ProjectStepType.LAND_PLOT;

  /** Стоимость земельного участка */
  amount: Monetary;
}
