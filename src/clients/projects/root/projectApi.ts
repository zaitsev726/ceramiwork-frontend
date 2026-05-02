import { createApi } from '@reduxjs/toolkit/query/react';
import { ProjectViewPreview } from './dto/response/ProjectViewPreview';
import { ProjectResponse } from './dto/response/ProjectResponse';
import { ProjectViewResponse } from './dto/response/ProjectViewResponse';
import { CreateProjectRequest } from './dto/request/CreateProjectRequest';
import { PatchProjectRequest } from './dto/request/PatchProjectRequest';
import { ProjectsFilter } from '@/clients/projects/root/dto/data/ProjectsFilter';
import { PageResponse } from '@/clients/common/types';
import { baseQueryWithReauth } from '@/clients/common/baseQueryWithReauth';

export const projectApi = createApi({
  reducerPath: 'projectApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Project', 'Projects'],
  endpoints: (builder) => ({
    /**
     * Получение страницы проектов
     */
    findAllProjects: builder.query<PageResponse<ProjectViewPreview>, ProjectsFilter>({
      query: (filter) => ({
        url: '/v1/projects',
        method: 'GET',
        params: filter,
      }),
      providesTags: ['Projects'],
    }),

    /**
     * Создание проекта
     */
    createProject: builder.mutation<ProjectResponse, CreateProjectRequest>({
      query: (body) => ({
        url: '/v1/projects',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Projects'],
    }),

    /**
     * Обновление проекта
     */
    patchProject: builder.mutation<ProjectResponse, { projectId: string; body: PatchProjectRequest }>({
      query: ({ projectId, body }) => ({
        url: `/v1/projects/${projectId}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (result, error, { projectId }) => [
        'Projects',
        { type: 'Project', id: projectId },
      ],
    }),

    /**
     * Получение проекта по идентификатору
     */
    findProjectById: builder.query<ProjectViewResponse, string>({
      query: (projectId) => ({
        url: `/v1/projects/${projectId}`,
        method: 'GET',
      }),
      providesTags: (result, error, projectId) => [{ type: 'Project', id: projectId }],
    }),
  }),
});

export const {
  useFindAllProjectsQuery,
  useCreateProjectMutation,
  usePatchProjectMutation,
  useFindProjectByIdQuery,
} = projectApi;