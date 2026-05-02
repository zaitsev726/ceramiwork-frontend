/**
 * Статусная модель акта приема-передачи
 */
export enum ActStatus {
  /** Акт приема создан и ожидает подписания администратором */
  ACT_AWAITS_SIGNING_ACT_BY_ADMIN = 'ACT_AWAITS_SIGNING_ACT_BY_ADMIN',

  /** Ожидается подписание акта приема-передачи покупателем */
  ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER = 'ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER',

  /** Завершен */
  COMPLETED = 'COMPLETED'
}
