/**
 * Объединенный API для управления участием в проектах
 *
 * Объединяет следующие API:
 * - Investment Shares (доли участия)
 * - Money Transfers (денежные переводы)
 * - Project Steps (этапы проектов)
 * - Tranches (траншы)
 * - Tranche Groups (группы траншей)
 * - Acts (акты приема-передачи)
 * - Document Templates (шаблоны документов)
 *
 * Использует единую систему тегов кэша для правильной инвалидации
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '@/clients/common/baseQueryWithReauth';

/**
 * Базовый API для участия в проектах
 *
 * TagTypes:
 * - ProjectStep: Этапы проектов (FUNDRAISING, TRANCHE_GROUP)
 * - InvestmentShare: Доли участия инвесторов
 * - MoneyTransfer: Денежные переводы
 * - Tranche: Отдельные траншы
 * - TrancheGroup: Группы траншей
 * - Act: Акты приема-передачи
 * - DocumentTemplate: Шаблоны документов
 */
export const projectParticipationApi = createApi({
  reducerPath: 'projectParticipationApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'ProjectStep',
    'InvestmentShare',
    'MoneyTransfer',
    'Tranche',
    'TrancheGroup',
    'Act',
    'DocumentTemplate'
  ],
  endpoints: () => ({})
});
