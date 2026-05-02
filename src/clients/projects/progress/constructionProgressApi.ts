import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '@/clients/common/baseQueryWithReauth';
import { PageResponse } from '@/clients/common/types';
import { ConstructionProgressEntryResponse } from './dto/response/ConstructionProgressEntryResponse';
import { UpsertConstructionProgressEntryRequest } from './dto/request/UpsertConstructionProgressEntryRequest';
import { ConstructionProgressEntryFilter } from './dto/data/ConstructionProgressEntryFilter';

export const constructionProgressApi = createApi({
  reducerPath: 'constructionProgressApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['ConstructionProgressEntry', 'ConstructionProgressEntries'],
  endpoints: (builder) => ({
    /**
     * Создание записи о прогрессе строительства
     */
    createConstructionProgressEntry: builder.mutation<
      ConstructionProgressEntryResponse,
      { projectId: string; body: UpsertConstructionProgressEntryRequest }
    >({
      query: ({ projectId, body }) => ({
        url: `/v1/projects/${projectId}/construction-progress/entries`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (result, error, { projectId }) => [
        'ConstructionProgressEntries',
        { type: 'ConstructionProgressEntries', id: projectId },
      ],
    }),

    /**
     * Обновление записи о прогрессе строительства
     */
    updateConstructionProgressEntry: builder.mutation<
      ConstructionProgressEntryResponse,
      { entryId: string; body: UpsertConstructionProgressEntryRequest }
    >({
      query: ({ entryId, body }) => ({
        url: `/v1/projects/construction-progress/entries/${entryId}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (result, error, { entryId }) => [
        'ConstructionProgressEntries',
        { type: 'ConstructionProgressEntry', id: entryId },
      ],
    }),

    /**
     * Удаление записи о прогрессе строительства
     */
    deleteConstructionProgressEntry: builder.mutation<void, string>({
      query: (entryId) => ({
        url: `/v1/projects/construction-progress/entries/${entryId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, entryId) => [
        'ConstructionProgressEntries',
        { type: 'ConstructionProgressEntry', id: entryId },
      ],
    }),

    /**
     * Получение записей о прогрессе строительства
     */
    findConstructionProgressEntries: builder.query<
      PageResponse<ConstructionProgressEntryResponse>,
      ConstructionProgressEntryFilter
    >({
      query: (filter) => ({
        url: '/v1/projects/construction-progress/entries',
        method: 'GET',
        params: filter,
      }),
      providesTags: (result, error, filter) => {
        const tags: any[] = ['ConstructionProgressEntries'];
        
        if (filter.projectId) {
          tags.push({ type: 'ConstructionProgressEntries', id: filter.projectId });
        }
        
        if (result?.data) {
          result.data.forEach((entry) => {
            tags.push({ type: 'ConstructionProgressEntry', id: entry.id });
          });
        }
        
        return tags;
      },
    }),
  }),
});

export const {
  useCreateConstructionProgressEntryMutation,
  useUpdateConstructionProgressEntryMutation,
  useDeleteConstructionProgressEntryMutation,
  useFindConstructionProgressEntriesQuery,
} = constructionProgressApi;