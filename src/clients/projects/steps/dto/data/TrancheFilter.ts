import { PageRequest } from '@/clients/common/types';
import { TrancheStatus } from './TrancheStatus';

/**
 * Фильтр траншей этапа 'Группы траншей'
 */
export interface TrancheFilter extends PageRequest {
  /** Идентификаторы траншей */
  ids?: string[];
  
  /** Идентификатор этапа 'Группы траншей' */
  stepId?: string;
  
  /** Статус транша */
  status?: TrancheStatus;
}