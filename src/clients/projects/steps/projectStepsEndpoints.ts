/**
 * Endpoints для управления этапами проектов
 *
 * Согласно дорожной карте:
 * - Создание этапа → инвалидирует список этапов проекта
 * - Удаление этапа → инвалидирует списки и конкретный этап
 */

import { projectParticipationApi } from '../projectParticipationApi';
import { PageResponse } from '@/clients/common/types';
import { ProjectStepsFilter } from './dto/data/ProjectStepsFilter';
import { CreateProjectStepRequest } from './dto/request/CreateProjectStepRequest';
import { ProjectStepResponse } from './dto/response/ProjectStepResponse';

export const projectStepsEndpoints = projectParticipationApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * Получение списка этапов проекта
     */
    findAllProjectSteps: builder.query<PageResponse<ProjectStepResponse>, ProjectStepsFilter>({
      query: filter => ({
        url: '/v1/projects/steps',
        params: filter
      }),
      providesTags: (result, error, args) => {
        const tags: any[] = [{ type: 'ProjectStep', id: 'LIST' }];

        // Тег для конкретного проекта
        if (args.projectId) {
          tags.push({ type: 'ProjectStep', id: `project-${args.projectId}` });
        }

        // Теги для каждого этапа
        if (result?.data) {
          result.data.forEach(step => {
            tags.push({ type: 'ProjectStep', id: step.id });
          });
        }

        return tags;
      }
    }),

    /**
     * Создание нового этапа проекта
     *
     * Инвалидирует список этапов проекта
     */
    createProjectStep: builder.mutation<
      ProjectStepResponse,
      {
        projectId: string;
        request: CreateProjectStepRequest;
      }
    >({
      query: ({ projectId, request }) => ({
        url: `/v1/projects/${projectId}/steps`,
        method: 'POST',
        body: request
      }),
      invalidatesTags: (result, error, args) => [
        { type: 'ProjectStep', id: 'LIST' },
        { type: 'ProjectStep', id: `project-${args.projectId}` }
      ]
    }),

    /**
     * Удаление этапа проекта
     *
     * Инвалидирует списки и конкретный этап
     */
    deleteProjectStep: builder.mutation<void, string>({
      query: stepId => ({
        url: `/v1/projects/steps/${stepId}`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, stepId) => [
        { type: 'ProjectStep', id: 'LIST' },
        { type: 'ProjectStep', id: stepId }
      ]
    })
  })
});

export const {
  useFindAllProjectStepsQuery,
  useCreateProjectStepMutation,
  useDeleteProjectStepMutation
} = projectStepsEndpoints;
