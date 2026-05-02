import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {CollectionResponse, PageResponse} from '../../../common/types';
import {ProjectInvestmentDocumentTemplatePreview, ProjectInvestmentDocumentTemplateViewPreview, InvestmentDocumentTemplateType, InvestmentParticipationType, UpsertProjectInvestmentDocumentTemplateRequest} from './types';
import {API_BASE_URL} from "../../../../config";
import {TOKEN_STORAGE_KEY} from "../../../../common/constants";

export const projectInvestmentDocumentTemplatesApi = createApi({
    reducerPath: 'projectInvestmentDocumentTemplatesApi',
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
    tagTypes: ['ProjectInvestmentDocumentTemplates'],
    endpoints: (builder) => ({
        upsertProjectInvestmentDocumentTemplate: builder.mutation<
            ProjectInvestmentDocumentTemplatePreview,
            { projectId: string; request: UpsertProjectInvestmentDocumentTemplateRequest }
        >({
            query: ({ projectId, request }) => ({
                url: `/v1/projects/${projectId}/investments/documents/templates`,
                method: 'POST',
                body: request,
            }),
            invalidatesTags: ['ProjectInvestmentDocumentTemplates'],
        }),

        deleteProjectInvestmentDocumentTemplate: builder.mutation<void, string>({
            query: (fileId) => ({
                url: `/v1/projects/investments/documents/templates/${fileId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['ProjectInvestmentDocumentTemplates'],
        }),

        getProjectInvestmentDocumentTemplates: builder.query<
            PageResponse<ProjectInvestmentDocumentTemplateViewPreview>,
            { projectId: string; pageNum?: number; pageSize?: number }
        >({
            query: ({ projectId, pageNum = 0, pageSize = 10 }) => ({
                url: `/v1/projects/${projectId}/investments/documents/templates`,
                params: { pageNum, pageSize },
            }),
            providesTags: ['ProjectInvestmentDocumentTemplates'],
        }),

        getPossibleTemplateTypes: builder.query<CollectionResponse<InvestmentDocumentTemplateType>, void>({
            query: () => '/v1/projects/investments/documents/templates/types',
            transformResponse: (response: InvestmentDocumentTemplateType[]) => response,
        }),

        getPossibleParticipantTypes: builder.query<CollectionResponse<InvestmentParticipationType>, void>({
            query: () => '/v1/projects/investments/documents/templates/participants',
            transformResponse: (response: InvestmentParticipationType[]) => response,
        }),
    }),
});

export const {
    useUpsertProjectInvestmentDocumentTemplateMutation,
    useDeleteProjectInvestmentDocumentTemplateMutation,
    useGetProjectInvestmentDocumentTemplatesQuery,
    useGetPossibleTemplateTypesQuery,
    useGetPossibleParticipantTypesQuery,
} = projectInvestmentDocumentTemplatesApi;