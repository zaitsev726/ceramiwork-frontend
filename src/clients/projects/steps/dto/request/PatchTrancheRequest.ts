import { TrancheStatus } from '../data/TrancheStatus';

/**
 * Запрос на обновление данных транша в группе траншей
 * Null поля игнорируются и не обновляют соответствующие поля этапа
 */
export interface PatchTrancheRequest {
  /** Название транша */
  title?: string;
  
  /** Сумма транша */
  amount?: number;
  
  /** Статус транша */
  status?: TrancheStatus;
}