import { ParticipationType } from '../data/ParticipationType';

/**
 * Запрос на создание инвестиционной доли
 */
export interface CreateInvestmentShareRequest {
  /** Идентификатор этапа проекта */
  stepId: string;
  
  /** 
   * Сумма участия в этапе
   * Может быть null в случае, если этап не подразумевает контроль суммы пользователем
   */
  amount?: number;
  
  /** Тип участия в инвестиционной доли */
  participationType: ParticipationType;
}