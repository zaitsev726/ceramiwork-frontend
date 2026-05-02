/**
 * Статусная модель этапа 'Сбор средств'
 */
export enum FundraisingStepStatus {
  /** Новый этап */
  NEW = 'NEW',
  
  /** В процессе сбора средств */
  IN_PROGRESS = 'IN_PROGRESS',
  
  /** Средства собраны */
  COMPLETED = 'COMPLETED',
}