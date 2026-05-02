import { TrancheStatus } from '../data/TrancheStatus';
import { Monetary } from '../Monetary';

/**
 * Ответ с данными транша
 */
export interface TrancheResponse {
  /** Идентификатор транша */
  id: string;
  
  /** Идентификатор группы траншей */
  trancheGroupId: string;
  
  /** Название транша */
  title: string;
  
  /** Сумма транша */
  amount: Monetary;
  
  /** Статус транша */
  status: TrancheStatus;
}