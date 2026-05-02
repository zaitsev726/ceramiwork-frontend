import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '../../../config';
import { TOKEN_STORAGE_KEY } from '../../../common/constants';
import { IInvestmentCharacteristics, IUpsertProjectInvestmentCharacteristicsRequest } from './types';

export const investmentCharacteristicsApi = createApi({
    reducerPath: 'investmentCharacteristicsRtkApi',
    tagTypes: ['InvestmentCharacteristics'], // Добавляем тип тега для кэширования
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        prepareHeaders: (headers) => {
            const token = localStorage.getItem(TOKEN_STORAGE_KEY);
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        }
    }),
    endpoints: (builder) => ({
        getInvestmentCharacteristics: builder.query<IInvestmentCharacteristics, string>({
            query: (projectId) => `/v1/projects/${projectId}/investments/characteristics`,
            providesTags: (result, error, projectId) => [
                { type: 'InvestmentCharacteristics', id: projectId }
            ],
        }),

        upsertInvestmentCharacteristics: builder.mutation<
            IInvestmentCharacteristics,
            { projectId: string, request: IUpsertProjectInvestmentCharacteristicsRequest }
        >({
            query: ({ projectId, request }) => ({
                url: `/v1/projects/${projectId}/investments/characteristics`,
                method: 'POST',
                body: request
            }),
            invalidatesTags: (result, error, { projectId }) => [
                { type: 'InvestmentCharacteristics', id: projectId }
            ],
        }),
    }),
});

export const {
    useGetInvestmentCharacteristicsQuery,
    useUpsertInvestmentCharacteristicsMutation
} = investmentCharacteristicsApi;