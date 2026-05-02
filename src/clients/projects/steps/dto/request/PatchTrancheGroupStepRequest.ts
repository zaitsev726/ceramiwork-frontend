import { TrancheGroupStepStatus } from '../data/TrancheGroupStepStatus';

/**
 * Запрос на обновление данных этапа 'Группы траншей' проекта
 * Null поля игнорируются и не обновляют соответствующие поля этапа
 */
export interface PatchTrancheGroupStepRequest {
  /** Название этапа */
  title?: string;
  
  /** Статус этапа */
  status?: TrancheGroupStepStatus;
}