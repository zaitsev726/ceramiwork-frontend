/**
 * Endpoints для управления траншами
 *
 * Согласно дорожной карте:
 * - Создание транша → инвалидирует группу траншей
 * - Изменение транша → инвалидирует группу и акты (т.к. может создаться акт)
 * - Удаление транша → инвалидирует группу
 */

import { projectParticipationApi } from '../projectParticipationApi';
import { PageResponse } from '@/clients/common/types';
import { TrancheFilter } from './dto/data/TrancheFilter';
import { CreateTrancheRequest } from './dto/request/CreateTrancheRequest';
import { PatchTrancheRequest } from './dto/request/PatchTrancheRequest';
import { TrancheResponse } from './dto/response/TrancheResponse';

export const tranchesEndpoints = projectParticipationApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * Получение списка траншей в группе
     */
    findAllTranches: builder.query<PageResponse<TrancheResponse>, TrancheFilter>({
      query: filter => ({
        url: '/v1/projects/steps/TRANCHE_GROUP/tranches',
        params: filter
      }),
      providesTags: (result, error, args) => {
        const tags: any[] = [{ type: 'Tranche', id: 'LIST' }];

        // Тег для конкретной группы траншей
        if (args.stepId) {
          tags.push({ type: 'Tranche', id: `group-${args.stepId}` });
        }

        // Теги для каждого транша
        if (result?.data) {
          result.data.forEach(tranche => {
            tags.push({ type: 'Tranche', id: tranche.id });
          });
        }

        return tags;
      }
    }),

    /**
     * Создание нового транша в группе
     *
     * Согласно дорожной карте:
     * - Инвалидирует список траншей группы
     * - Инвалидирует саму группу траншей (ProjectStep)
     */
    createTranche: builder.mutation<
      TrancheResponse,
      {
        stepId: string;
        request: CreateTrancheRequest;
      }
    >({
      query: ({ stepId, request }) => ({
        url: `/v1/projects/steps/TRANCHE_GROUP/${stepId}/tranches`,
        method: 'POST',
        body: request
      }),
      invalidatesTags: (result, error, args) => [
        { type: 'Tranche', id: 'LIST' },
        { type: 'Tranche', id: `group-${args.stepId}` },
        { type: 'ProjectStep', id: args.stepId }
      ]
    }),

    /**
     * Изменение статуса транша
     *
     * Согласно дорожной карте:
     * - Инвалидирует транш и группу
     * - Инвалидирует акты (т.к. при переходе в AWAITING_ACT_SIGNING создается акт)
     */
    patchTranche: builder.mutation<
      TrancheResponse,
      {
        trancheId: string;
        request: PatchTrancheRequest;
      }
    >({
      query: ({ trancheId, request }) => ({
        url: `/v1/projects/steps/TRANCHE_GROUP/tranches/${trancheId}`,
        method: 'PATCH',
        body: request
      }),
      invalidatesTags: (result, error, args) => {
        const tags: any[] = [
          { type: 'Tranche', id: 'LIST' },
          { type: 'Tranche', id: args.trancheId },
          // Инвалидируем акты (может создаться новый акт)
          { type: 'Act', id: 'LIST' }
        ];

        // Инвалидируем группу траншей
        if (result?.trancheGroupId) {
          tags.push({ type: 'Tranche', id: `group-${result.trancheGroupId}` });
          tags.push({ type: 'ProjectStep', id: result.trancheGroupId });
        }

        return tags;
      }
    }),

    /**
     * Удаление транша
     */
    deleteTranche: builder.mutation<void, string>({
      query: trancheId => ({
        url: `/v1/projects/steps/TRANCHE_GROUP/tranches/${trancheId}`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, trancheId) => [
        { type: 'Tranche', id: 'LIST' },
        { type: 'Tranche', id: trancheId }
      ]
    })
  })
});

export const {
  useFindAllTranchesQuery,
  useCreateTrancheMutation,
  usePatchTrancheMutation,
  useDeleteTrancheMutation
} = tranchesEndpoints;
