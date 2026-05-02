/**
 * Endpoints для управления актами приема-передачи
 *
 * Согласно дорожной карте:
 * - Акты создаются автоматически при изменении статуса транша
 * - Подписание актов происходит через ЭДО (отслеживается backend)
 */

import { projectParticipationApi } from '../projectParticipationApi';
import { PageResponse } from '@/clients/common/types';
import type { ActViewPreview } from './dto/act/ActViewPreview';
import type { ActsFilter } from './dto/act/ActsFilter';

export const actsEndpoints = projectParticipationApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * Получить список актов с фильтрацией
     *
     * Акты связаны с траншами и автоматически создаются backend
     * при переходе транша в статус AWAITING_ACT_SIGNING
     */
    findAllActs: builder.query<PageResponse<ActViewPreview>, ActsFilter>({
      query: filter => ({
        url: '/v1/projects/shares/acts',
        params: filter
      }),
      providesTags: (result, error, args) => {
        const tags: any[] = [{ type: 'Act', id: 'LIST' }];

        // Теги для конкретных траншей
        if (args.tranchesIds) {
          args.tranchesIds.forEach(trancheId => {
            tags.push({ type: 'Act', id: `tranche-${trancheId}` });
          });
        }

        // Теги для каждого акта (используем trancheId как ID акта)
        if (result?.data) {
          result.data.forEach(act => {
            tags.push({ type: 'Act', id: act.trancheId });
          });
        }

        return tags;
      }
    })
  })
});

export const { useFindAllActsQuery } = actsEndpoints;
