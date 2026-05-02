/**
 * Статусная модель транша
 */
export enum TrancheStatus {
  /** Новый */
  NEW = 'NEW',

  /** Ожидается сбор средств */
  MONEY_COLLECTION = 'MONEY_COLLECTION',

  /** Строительство в процессе - сбор средств завершен */
  BUILDING_IN_PROGRESS = 'BUILDING_IN_PROGRESS',

  /** Строительство завершено */
  BUILDING_COMPLETED = 'BUILDING_COMPLETED',

  /**
   * Ожидает приема-передачи.
   */
  AWAITING_ACCEPTANCE = 'AWAITING_ACCEPTANCE',

  /** Завершен */
  COMPLETED = 'COMPLETED'
}