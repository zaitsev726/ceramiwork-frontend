import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '../../../config';
import { TOKEN_STORAGE_KEY } from '../../../common/constants';
import { ISetupProjectImagesRequest, IProjectImagePreview } from './types';
import { PageResponse } from '../../common/types';

export const projectImagesApi = createApi({
    reducerPath: 'projectImagesRtkApi',
    tagTypes: ['ProjectImages'], // Добавляем тип тега для кэширования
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
        getProjectImages: builder.query<
            PageResponse<IProjectImagePreview>,
            { projectId: string; pageSize?: number; pageNum?: number }
        >({
            query: ({ projectId, pageSize = 10, pageNum = 0 }) => ({
                url: `/v1/projects/${projectId}/images`,
                params: { pageSize, pageNum }
            }),
            providesTags: (result, error, { projectId }) => [
                { type: 'ProjectImages', id: projectId }
            ],
        }),

        setupProjectImages: builder.mutation<
            string[],
            { projectId: string; request: ISetupProjectImagesRequest }
        >({
            query: ({ projectId, request }) => ({
                url: `/v1/projects/${projectId}/images`,
                method: 'POST',
                body: request
            }),
            invalidatesTags: (result, error, { projectId }) => [
                { type: 'ProjectImages', id: projectId }
            ],
        }),

        createMainImage: builder.mutation<
            void,
            { projectId: string; imageId: string }
        >({
            query: ({ projectId, imageId }) => ({
                url: `/v1/projects/${projectId}/images/${imageId}/main`,
                method: 'POST'
            }),
            invalidatesTags: (result, error, { projectId }) => [
                { type: 'ProjectImages', id: projectId }
            ],
        }),

        deleteMainImage: builder.mutation<void, string>({
            query: (projectId) => ({
                url: `/v1/projects/${projectId}/images/main`,
                method: 'DELETE'
            }),
        }),
    }),
});

export const {
    useGetProjectImagesQuery,
    useSetupProjectImagesMutation,
    useCreateMainImageMutation,
    useDeleteMainImageMutation
} = projectImagesApi;