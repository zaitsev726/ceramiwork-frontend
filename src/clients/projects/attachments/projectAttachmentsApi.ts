import { createApi } from '@reduxjs/toolkit/query/react';
import { ProjectAttachmentViewPreview } from './dto/ProjectAttachmentViewPreview';
import { UploadProjectAttachmentRequest } from './dto/UploadProjectAttachmentRequest';
import { ProjectAttachmentPreview } from './dto/ProjectAttachmentPreview';
import { PageResponse } from '../../common/types';
import { baseQuery } from '../../common/baseQuery';
import { ProjectAttachmentFilter } from './dto/ProjectAttachmentFilter';
import { baseQueryWithReauth } from '@/clients/common/baseQueryWithReauth';

export const projectAttachmentsApi = createApi({
  reducerPath: 'projectAttachmentsApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['ProjectAttachment'],
  endpoints: (builder) => ({
    findAllAttachments: builder.query<PageResponse<ProjectAttachmentViewPreview>, ProjectAttachmentFilter>({
      query: ({ projectId, pageNum = 0, pageSize = 10 }) => ({
        url: `/v1/projects/${projectId}/attachments`,
        params: { pageNum, pageSize },
      }),
      providesTags: (result, error, { projectId }) => [
        { type: 'ProjectAttachment', id: projectId },
      ],
    }),

    uploadAttachment: builder.mutation<ProjectAttachmentPreview, {
      projectId: string;
      request: UploadProjectAttachmentRequest;
    }>({
      query: ({ projectId, request }) => ({
        url: `/v1/projects/${projectId}/attachments`,
        method: 'POST',
        body: request,
      }),
      invalidatesTags: (result, error, { projectId }) => [
        { type: 'ProjectAttachment', id: projectId },
      ],
    }),

    deleteAttachment: builder.mutation<void, string>({
      query: (fileId) => ({
        url: `/v1/projects/attachments/${fileId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['ProjectAttachment'],
    }),
  }),
});

export const {
  useFindAllAttachmentsQuery,
  useUploadAttachmentMutation,
  useDeleteAttachmentMutation,
} = projectAttachmentsApi;

