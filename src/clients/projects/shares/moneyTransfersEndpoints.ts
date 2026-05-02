/**
 * Endpoints для управления денежными переводами
 *
 * Согласно дорожной карте:
 * - Изменение статуса перевода → инвалидирует InvestmentShare и ProjectStep
 * - После MONEY_WAS_RECEIVED доля автоматически завершается (backend)
 */

import { projectParticipationApi } from '../projectParticipationApi';
import { PageResponse } from '@/clients/common/types';
import { PatchMoneyTransferRequest } from './dto/moneytransfer/PatchMoneyTransferRequest';
import { MoneyTransferResponse } from './dto/moneytransfer/MoneyTransferResponse';
import { MoneyTransferViewPreview } from './dto/moneytransfer/MoneyTransferViewPreview';

export interface MoneyTransferFilter {
  /** Идентификатор доли (несмотря на название investmentShareId в API) */
  investmentShareId?: string;
  /** Идентификатор участника проекта */
  projectParticipantId?: string;
  /** Номер страницы */
  pageNum?: number;
  /** Размер страницы */
  pageSize?: number;
}

export const moneyTransfersEndpoints = projectParticipationApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * Получение списка денежных переводов с фильтрацией и пагинацией
     */
    findAllMoneyTransfers: builder.query<
      PageResponse<MoneyTransferViewPreview>,
      MoneyTransferFilter
    >({
      query: filter => ({
        url: '/v1/projects/shares/money-transfers',
        method: 'GET',
        params: {
          investmentShareId: filter.investmentShareId,
          projectParticipantId: filter.projectParticipantId,
          pageNum: filter.pageNum || 0,
          pageSize: filter.pageSize || 10
        }
      }),
      providesTags: (result, error, filter) => {
        const tags: any[] = [{ type: 'MoneyTransfer', id: 'LIST' }];

        // Теги для конкретной доли
        if (filter.investmentShareId) {
          tags.push({ type: 'MoneyTransfer', id: `share-${filter.investmentShareId}` });
        }

        // Теги для каждого перевода
        if (result?.data) {
          result.data.forEach(item => {
            tags.push({ type: 'MoneyTransfer', id: item.id });
          });
        }

        return tags;
      }
    }),

    /**
     * Обновление денежного перевода (изменение статуса)
     *
     * Согласно дорожной карте:
     * - Инвалидирует список переводов
     * - Инвалидирует долю (т.к. её статус может измениться)
     * - Инвалидирует этап (для обновления статуса после завершения оплаты)
     * - Инвалидирует транш (для траншевых проектов)
     */
    patchMoneyTransfer: builder.mutation<
      MoneyTransferResponse,
      {
        moneyTransferId: string;
        request: PatchMoneyTransferRequest;
      }
    >({
      query: ({ moneyTransferId, request }) => ({
        url: `/v1/projects/shares/money-transfers/${moneyTransferId}`,
        method: 'PATCH',
        body: request
      }),
      invalidatesTags: (result, error, { moneyTransferId }) => [
        { type: 'MoneyTransfer', id: 'LIST' },
        { type: 'MoneyTransfer', id: moneyTransferId },
        // Инвалидируем долю и этап (они обновятся после изменения статуса перевода)
        { type: 'InvestmentShare', id: 'LIST' },
        { type: 'ProjectStep', id: 'LIST' },
        // Инвалидируем траншы (для траншевых проектов)
        { type: 'Tranche', id: 'LIST' }
      ]
    })
  })
});

export const { useFindAllMoneyTransfersQuery, usePatchMoneyTransferMutation } =
  moneyTransfersEndpoints;
