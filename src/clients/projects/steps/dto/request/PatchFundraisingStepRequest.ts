import { FundraisingStepStatus } from '../data/FundraisingStepStatus';

/**
 * Запрос на обновление этапа 'Сбора средств' проекта
 * Поля с null или undefined значениями игнорируются
 */
export interface PatchFundraisingStepRequest {
  /** Название этапа */
  title?: string;
  
  /** Количество средств, которое необходимо собрать */
  amount?: number;
  
  /** Статус этапа */
  status?: FundraisingStepStatus;
}