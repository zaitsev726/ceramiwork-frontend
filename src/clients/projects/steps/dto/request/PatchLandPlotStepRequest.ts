import { LandPlotStepStatus } from '../data/LandPlotStepStatus';
import { Monetary } from '../Monetary';

/**
 * Запрос на обновление этапа покупки земельного участка проекта
 * Поля с null или undefined значениями игнорируются
 */
export interface PatchLandPlotStepRequest {
  /** Название этапа */
  title?: string;

  /** Стоимость земельного участка */
  amount?: Monetary;

  /** Статус этапа */
  status?: LandPlotStepStatus;
}
