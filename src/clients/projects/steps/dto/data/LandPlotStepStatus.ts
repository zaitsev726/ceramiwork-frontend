/**
 * Статусная модель этапа 'Покупка земли'
 */
export enum LandPlotStepStatus {
  /** Новый этап */
  NEW = 'NEW',

  /** В процессе покупки земли */
  IN_PROGRESS = 'IN_PROGRESS',

  /** Средства собраны */
  COMPLETED = 'COMPLETED'
}
