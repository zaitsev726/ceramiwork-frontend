/**
 * Endpoints для дополнительных операций:
 * - Fundraising steps (этапы долевого сбора средств)
 * - Tranche group steps (группы траншей)
 * - Document templates (шаблоны документов)
 */

import { projectParticipationApi } from '../projectParticipationApi';
import { PageResponse } from '@/clients/common/types';
import { PatchFundraisingStepRequest } from './dto/request/PatchFundraisingStepRequest';
import { FundraisingStepResponse } from './dto/response/FundraisingStepResponse';
import { PatchTrancheGroupStepRequest } from './dto/request/PatchTrancheGroupStepRequest';
import { TrancheGroupResponse } from './dto/response/TrancheGroupResponse';
import { ProjectsDocumentTemplatesFilter } from './dto/data/ProjectsDocumentTemplatesFilter';
import { DocumentType } from './dto/data/DocumentType';
import { ParticipationType } from './dto/data/ParticipationType';
import { UpsertProjectDocumentTemplateRequest } from './dto/request/UpsertProjectDocumentTemplateRequest';
import { ProjectDocumentTemplatePreview } from './dto/response/ProjectDocumentTemplatePreview';
import { ProjectDocumentTemplateViewPreview } from './dto/response/ProjectDocumentTemplateViewPreview';
import { PatchLandPlotStepRequest } from './dto/request/PatchLandPlotStepRequest';
import { LandPlotStepResponse } from './dto/response/LandPlotStepResponse';

export const additionalEndpoints = projectParticipationApi.injectEndpoints({
  endpoints: builder => ({
    /**
     * Изменение этапа долевого сбора средств
     */
    patchFundraisingStep: builder.mutation<
      FundraisingStepResponse,
      {
        stepId: string;
        request: PatchFundraisingStepRequest;
      }
    >({
      query: ({ stepId, request }) => ({
        url: `/v1/projects/steps/FUNDRAISING/${stepId}`,
        method: 'PATCH',
        body: request
      }),
      invalidatesTags: (result, error, args) => [
        { type: 'ProjectStep', id: 'LIST' },
        { type: 'ProjectStep', id: args.stepId }
      ]
    }),

    /**
     * Изменение этапа покупки земельного участка
     */
    patchLandPlotStep: builder.mutation<
      LandPlotStepResponse,
      {
        stepId: string;
        request: PatchLandPlotStepRequest;
      }
    >({
      query: ({ stepId, request }) => ({
        url: `/v1/projects/steps/LAND_PLOT/${stepId}`,
        method: 'PATCH',
        body: request
      }),
      invalidatesTags: (result, error, args) => [
        { type: 'ProjectStep', id: 'LIST' },
        { type: 'ProjectStep', id: args.stepId }
      ]
    }),

    /**
     * Изменение группы траншей
     */
    patchTrancheGroupStep: builder.mutation<
      TrancheGroupResponse,
      {
        stepId: string;
        request: PatchTrancheGroupStepRequest;
      }
    >({
      query: ({ stepId, request }) => ({
        url: `/v1/projects/steps/TRANCHE_GROUP/${stepId}`,
        method: 'PATCH',
        body: request
      }),
      invalidatesTags: (result, error, args) => [
        { type: 'ProjectStep', id: 'LIST' },
        { type: 'ProjectStep', id: args.stepId },
        // Инвалидируем траншы группы
        { type: 'Tranche', id: 'LIST' },
        { type: 'Tranche', id: `group-${args.stepId}` }
      ]
    }),

    /**
     * Получение списка шаблонов документов
     */
    findAllProjectDocumentTemplates: builder.query<
      PageResponse<ProjectDocumentTemplateViewPreview>,
      ProjectsDocumentTemplatesFilter
    >({
      query: filter => ({
        url: '/v1/projects/documents/templates',
        params: filter
      }),
      providesTags: (result, error, args) => {
        const tags: any[] = [{ type: 'DocumentTemplate', id: 'LIST' }];

        // Теги для конкретного проекта
        if (args.projectId) {
          tags.push({ type: 'DocumentTemplate', id: `project-${args.projectId}` });
        }

        // Теги для конкретного этапа
        if (args.stepId) {
          tags.push({ type: 'DocumentTemplate', id: `step-${args.stepId}` });
        }

        // Теги для каждого шаблона
        if (result?.data) {
          result.data.forEach(template => {
            tags.push({ type: 'DocumentTemplate', id: template.fileInfo.id });
          });
        }

        return tags;
      }
    }),

    /**
     * Создание/обновление шаблона документа
     */
    upsertProjectDocumentTemplate: builder.mutation<
      ProjectDocumentTemplatePreview,
      UpsertProjectDocumentTemplateRequest
    >({
      query: request => ({
        url: '/v1/projects/documents/templates',
        method: 'POST',
        body: request
      }),
      invalidatesTags: (result, error, args) => {
        const tags: any[] = [{ type: 'DocumentTemplate', id: 'LIST' }];

        if (args.projectId) {
          tags.push({ type: 'DocumentTemplate', id: `project-${args.projectId}` });
        }

        if (args.stepId) {
          tags.push({ type: 'DocumentTemplate', id: `step-${args.stepId}` });
        }

        return tags;
      }
    }),

    /**
     * Удаление шаблона документа
     */
    deleteProjectDocumentTemplate: builder.mutation<void, string>({
      query: fileId => ({
        url: `/v1/projects/documents/templates/${fileId}`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, fileId) => [
        { type: 'DocumentTemplate', id: 'LIST' },
        { type: 'DocumentTemplate', id: fileId }
      ]
    }),

    /**
     * Получение возможных типов шаблонов документов
     */
    getPossibleTemplateTypes: builder.query<DocumentType[], void>({
      query: () => ({
        url: '/v1/projects/documents/templates/types'
      })
    }),

    /**
     * Получение возможных типов участников
     */
    getPossibleParticipantsTypes: builder.query<ParticipationType[], void>({
      query: () => ({
        url: '/v1/projects/documents/templates/participants'
      })
    })
  })
});

export const {
  usePatchFundraisingStepMutation,
  usePatchLandPlotStepMutation,
  usePatchTrancheGroupStepMutation,
  useFindAllProjectDocumentTemplatesQuery,
  useUpsertProjectDocumentTemplateMutation,
  useDeleteProjectDocumentTemplateMutation,
  useGetPossibleTemplateTypesQuery,
  useGetPossibleParticipantsTypesQuery
} = additionalEndpoints;
