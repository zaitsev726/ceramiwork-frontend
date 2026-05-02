import { createApi } from '@reduxjs/toolkit/query/react';
import { SetupProjectImagesRequest } from './dto/request/SetupProjectImagesRequest';
import { ProjectImagePreview } from './dto/response/ProjectImagePreview';
import { PageResponse } from '@/clients/common/types';
import { baseQueryWithReauth } from '@/clients/common/baseQueryWithReauth';

export const projectImageApi = createApi({
  reducerPath: 'projectImageApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['ProjectImages'],
  endpoints: builder => ({
    /**
     * Установка изображений проекта
     */
    setupProjectImages: builder.mutation<
      string[],
      { projectId: string; body: SetupProjectImagesRequest }
    >({
      query: ({ projectId, body }) => ({
        url: `/v1/projects/${projectId}/images`,
        method: 'POST',
        body
      }),
      invalidatesTags: (result, error, { projectId }) => [{ type: 'ProjectImages', id: projectId }]
    }),

    /**
     * Получение страницы изображений проекта
     */
    findAllProjectImages: builder.query<
      PageResponse<ProjectImagePreview>,
      { projectId: string; pageNum?: number; pageSize?: number }
    >({
      query: ({ projectId, pageNum = 0, pageSize = 10 }) => ({
        url: `/v1/projects/${projectId}/images`,
        method: 'GET',
        params: { pageNum, pageSize }
      }),
      providesTags: (result, error, { projectId }) => [{ type: 'ProjectImages', id: projectId }]
    })
  })
});

export const { useSetupProjectImagesMutation, useFindAllProjectImagesQuery } = projectImageApi;
