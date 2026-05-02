import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { IPatchProjectRequest, ICreateProjectRequest, IProjectPreview, IProjectResponse } from './types';
import { PageResponse } from '../../common/types';
import {API_BASE_URL} from "../../../config";
import {TOKEN_STORAGE_KEY} from "../../../common/constants";

export const projectsApi = createApi({
    reducerPath: 'projectsRtkApi',
    tagTypes: ['Project', 'Projects'], // Объявляем типы тегов для инвалидации кэша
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
        getAllProjects: builder.query<
            PageResponse<IProjectPreview>,
            { published?: boolean; pageSize?: number; pageNum?: number }
        >({
            query: ({ published, pageSize = 100, pageNum = 0 }) => ({
                url: `/v1/projects`,
                params: { published, pageSize, pageNum }
            }),
            providesTags: (result) =>
                result
                    ? [
                        ...result.data.map(({ id }) => ({ type: 'Project' as const, id })),
                        { type: 'Projects', id: 'LIST' },
                    ]
                    : [{ type: 'Projects', id: 'LIST' }],
        }),

        getProjectDetails: builder.query<IProjectResponse, string>({
            query: (projectId) => `/v1/projects/${projectId}`,
            providesTags: (result, error, projectId) => [{ type: 'Project', id: projectId }],
        }),

        createProject: builder.mutation<IProjectResponse, ICreateProjectRequest>({
            query: (request) => ({
                url: `/v1/projects`,
                method: 'POST',
                body: request
            }),
            invalidatesTags: (result, error,request) => [
                { type: 'Projects', id: 'LIST' },
            ],
        }),

        patchProject: builder.mutation<
            IProjectResponse,
            { projectId: string; request: IPatchProjectRequest }
        >({
            query: ({ projectId, request }) => ({
                url: `/v1/projects/${projectId}`,
                method: 'PATCH',
                body: request
            }),
            // Инвалидация кэша после успешной мутации
            invalidatesTags: (result, error, { projectId }) => [
                { type: 'Project', id: projectId },
                { type: 'Projects', id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useGetAllProjectsQuery,
    useGetProjectDetailsQuery,
    useCreateProjectMutation,
    usePatchProjectMutation
} = projectsApi;