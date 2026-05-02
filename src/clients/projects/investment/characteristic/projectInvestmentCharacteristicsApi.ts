import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '@/clients/common/baseQuery';
import { UpsertProjectInvestmentCharacteristicsRequest } from './dto/request/UpsertProjectInvestmentCharacteristicsRequest';
import { ProjectInvestmentCharacteristicsResponse } from './dto/response/ProjectInvestmentCharacteristicsResponse';
import { baseQueryWithReauth } from '@/clients/common/baseQueryWithReauth';

export const projectInvestmentCharacteristicsApi = createApi({
  reducerPath: 'projectInvestmentCharacteristicsApi',
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    /**
     * Создание или обновление инвестиционных характеристик проекта
     */
    upsertInvestmentCharacteristics: builder.mutation<
      ProjectInvestmentCharacteristicsResponse,
      { projectId: string; body: UpsertProjectInvestmentCharacteristicsRequest }
    >({
      query: ({ projectId, body }) => ({
        url: `/v1/projects/${projectId}/investments/characteristics`,
        method: 'POST',
        body,
      }),
    }),

    /**
     * Получение инвестиционных характеристик проекта
     */
    getInvestmentCharacteristics: builder.query<
      ProjectInvestmentCharacteristicsResponse,
      string
    >({
      query: (projectId ) => ({
        url: `/v1/projects/${projectId}/investments/characteristics`,
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useUpsertInvestmentCharacteristicsMutation,
  useGetInvestmentCharacteristicsQuery,
} = projectInvestmentCharacteristicsApi;

