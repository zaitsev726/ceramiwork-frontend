/**
 * Endpoints для управления инвестиционными долями
 * 
 * Согласно дорожной карте:
 * - Создание доли → инвалидирует ProjectStep (статистику этапа)
 * - Удаление доли → инвалидирует ProjectStep и статистику
 */

import { projectParticipationApi } from '../projectParticipationApi';
import { PageResponse } from '@/clients/common/types';
import { InvestmentShareFilter } from './dto/data/InvestmentShareFilter';
import { CreateInvestmentShareRequest } from './dto/request/CreateInvestmentShareRequest';
import { PatchInvestmentShareRequest } from './dto/request/PatchInvestmentShareRequest';
import { InvestmentShareViewPreview } from './dto/response/InvestmentShareViewPreview';
import { InvestmentShareResponse } from './dto/response/InvestmentShareResponse';
import { InvestmentSharesStatisticResponse } from './dto/response/InvestmentSharesStatisticResponse';

export const investmentSharesEndpoints = projectParticipationApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * Получение списка инвестиционных долей с фильтрацией и пагинацией
     */
    findAllInvestmentShares: builder.query<
      PageResponse<InvestmentShareViewPreview>,
      InvestmentShareFilter
    >({
      query: filter => ({
        url: '/v1/projects/steps/shares',
        method: 'GET',
        params: {
          stepsIds: filter.stepsIds,
          projectParticipantId: filter.projectParticipantId,
          pageNum: filter.pageNum || 0,
          pageSize: filter.pageSize || 10
        }
      }),
      providesTags: (result, error, filter) => {
        const tags: any[] = [{ type: 'InvestmentShare', id: 'LIST' }];

        // Теги для конкретных этапов
        if (filter.stepsIds) {
          filter.stepsIds.forEach(stepId => {
            tags.push({ type: 'InvestmentShare', id: `step-${stepId}` });
          });
        }

        // Теги для каждой доли
        if (result?.data) {
          result.data.forEach(share => {
            tags.push({ type: 'InvestmentShare', id: share.id });
          });
        }

        return tags;
      }
    }),

    /**
     * Создание новой инвестиционной доли
     *
     * Согласно дорожной карте:
     * - Инвалидирует список долей
     * - Инвалидирует статистику этапа
     * - Инвалидирует сам этап (для обновления статуса сбора средств)
     */
    createInvestmentShare: builder.mutation<InvestmentShareResponse, CreateInvestmentShareRequest>({
      query: request => ({
        url: '/v1/projects/steps/shares',
        method: 'POST',
        body: request
      }),
      invalidatesTags: (result, error, request) => [
        { type: 'InvestmentShare', id: 'LIST' },
        { type: 'InvestmentShare', id: `step-${request.stepId}` },
        { type: 'ProjectStep', id: request.stepId },
        { type: 'ProjectStep', id: 'LIST' }
      ]
    }),

    /**
     * Удаление инвестиционной доли
     *
     * Инвалидирует:
     * - Список долей
     * - Конкретную долю
     * - Статистику (через общий тег)
     */
    deleteInvestmentShare: builder.mutation<void, string>({
      query: investmentShareId => ({
        url: `/v1/projects/steps/shares/${investmentShareId}`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, investmentShareId) => [
        { type: 'InvestmentShare', id: 'LIST' },
        { type: 'InvestmentShare', id: investmentShareId },
        { type: 'ProjectStep', id: 'LIST' }
      ]
    }),

    /**
     * Обновление инвестиционной доли
     *
     * Используется для управления статусом доли.
     * Инвалидирует:
     * - Список долей
     * - Конкретную долю
     * - Статистику этапа
     */
    patchInvestmentShare: builder.mutation<
      void,
      {
        investmentShareId: string;
        request: PatchInvestmentShareRequest;
      }
    >({
      query: ({ investmentShareId, request }) => ({
        url: `/v1/projects/steps/shares/${investmentShareId}`,
        method: 'PATCH',
        body: request
      }),
      invalidatesTags: (result, error, args) => [
        { type: 'InvestmentShare', id: 'LIST' },
        { type: 'InvestmentShare', id: args.investmentShareId },
        { type: 'ProjectStep', id: 'LIST' }
      ]
    }),

    /**
     * Получение статистики по инвестиционным долям для этапа
     */
    getInvestmentShareStatistics: builder.query<InvestmentSharesStatisticResponse, string>({
      query: stepId => ({
        url: `/v1/projects/steps/${stepId}/shares/statistics`,
        method: 'GET'
      }),
      providesTags: (result, error, stepId) => [{ type: 'ProjectStep', id: stepId }]
    })
  })
});

export const {
  useFindAllInvestmentSharesQuery,
  useCreateInvestmentShareMutation,
  usePatchInvestmentShareMutation,
  useDeleteInvestmentShareMutation,
  useGetInvestmentShareStatisticsQuery
} = investmentSharesEndpoints;
