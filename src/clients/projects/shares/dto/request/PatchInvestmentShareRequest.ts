import { InvestmentShareStatus } from '../data/InvestmentShareStatus';

/**
 * Данные для обновления инвестиционной доли
 *
 * Используется для управления состоянием инвестиционной доли для этапов,
 * в которых не происходит подписание документов - Этап земельного участка.
 */
export interface PatchInvestmentShareRequest {
  /** Статус инвестиционной доли */
  status?: InvestmentShareStatus;
}
