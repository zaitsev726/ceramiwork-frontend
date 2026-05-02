import { createApi } from '@reduxjs/toolkit/query/react';
import { DocumentViewPreview } from './dto/DocumentViewPreview';
import { baseQuery } from '../../common/baseQuery';

export const documentsApi = createApi({
  reducerPath: 'documentsApi',
  baseQuery: baseQuery,
  endpoints: builder => ({
    getDocument: builder.query<DocumentViewPreview, string>({
      query: fileId => `/v1/documents/${fileId}`
    })
  })
});

export const { useGetDocumentQuery } = documentsApi;
