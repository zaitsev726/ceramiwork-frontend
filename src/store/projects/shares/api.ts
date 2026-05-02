import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {API_BASE_URL} from "../../../config";
import {TOKEN_STORAGE_KEY} from "../../../common/constants";
import {IInvestmentShare, IInvestmentSharePreview, IInvestmentSharesStatistic, ICreateInvestmentShareRequest} from "./types";
import {PageResponse} from '../../common/types';

export const sharesApi = createApi({
    reducerPath: 'sharesRtkApi',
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
    tagTypes: ['Shares', 'Statistics'],
    endpoints: (builder) => ({
        getShares: builder.query<PageResponse<IInvestmentSharePreview>, { projectId?: string, participantId?: string, pageNum?: number, pageSize?: number }>({
            query: (params) => ({
                url: '/v1/projects/investment/shares',
                params
            }),
            providesTags: ['Shares']
        }),

        getShareById: builder.query<IInvestmentShare, string>({
            query: (investmentShareId) => `/v1/projects/investment/shares/${investmentShareId}`,
        }),

        getSharesStatistics: builder.query<IInvestmentSharesStatistic, { projectId: string }>({
            query: (params) => ({
                url: '/v1/projects/investment/shares/statistics',
                params
            }),
            providesTags: ['Statistics']
        }),

        createShare: builder.mutation<IInvestmentShare, ICreateInvestmentShareRequest>({
            query: (requestBody) => ({
                url: '/v1/projects/investment/shares',
                method: 'POST',
                body: requestBody,
            }),
            invalidatesTags: ['Shares', 'Statistics']
        }),

        deleteShare: builder.mutation<void, string>({
            query: (investmentShareId) => ({
                url: `/v1/projects/investment/shares/${investmentShareId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Shares', 'Statistics']
        }),
    }),
});

export const {
    useGetSharesQuery,
    useGetShareByIdQuery,
    useGetSharesStatisticsQuery,
    useCreateShareMutation,
    useDeleteShareMutation
} = sharesApi;