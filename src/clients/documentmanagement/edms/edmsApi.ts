import { createApi } from '@reduxjs/toolkit/query/react';
import { DocumentInEDMSResponse } from './dto/DocumentInEDMSResponse';
import { UploadFileIntoEDMSRequest } from './dto/UploadFileIntoEDMSRequest';
import { baseQuery } from '../../common/baseQuery';

export const edmsApi = createApi({
  reducerPath: 'edmsApi',
  baseQuery: baseQuery,
  endpoints: builder => ({
    uploadFileIntoEDMS: builder.mutation<DocumentInEDMSResponse, UploadFileIntoEDMSRequest>({
      query: request => ({
        url: '/v1/electronic-document-management-system/upload-document',
        method: 'POST',
        body: request
      })
    })
  })
});

export const { useUploadFileIntoEDMSMutation } = edmsApi;
