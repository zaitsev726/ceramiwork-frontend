/**
 * Запрос на создание транша в 'Группе траншей'
 */
export interface CreateTrancheRequest {
  /** Заголовок транша */
  title: string;
  
  /** Сумма транша */
  amount: number;
}