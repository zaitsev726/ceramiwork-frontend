import { ProjectStepResponse } from './ProjectStepResponse';
import { ProjectStepType } from '../data/ProjectStepType';
import { LandPlotStepStatus } from '../data/LandPlotStepStatus';
import { Monetary } from '../Monetary';

/**
 * Данные о этапе покупки земельного участка проекта
 */
export interface LandPlotStepResponse extends ProjectStepResponse {
  /** Тип этапа (всегда LAND_PLOT) */
  type: ProjectStepType.LAND_PLOT;

  /** Стоимость земельного участка */
  amount: Monetary;

  /** Статус этапа */
  status: LandPlotStepStatus;
}
