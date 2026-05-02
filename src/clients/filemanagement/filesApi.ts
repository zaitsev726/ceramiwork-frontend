import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../common/baseQuery';
import { FileInfoPreview } from './dto/FileInfoPreview';
import { FileContentResponse } from './dto/FileContentResponse';
import { baseQueryWithReauth } from '@/clients/common/baseQueryWithReauth';

export const filesApi = createApi({
  reducerPath: 'filesApiClient',
  baseQuery: baseQueryWithReauth,
  endpoints: builder => ({
    getFileUrl: builder.query<string, string>({
      query: fileId => `/v1/files/${fileId}`,
      transformResponse: (response: { fileUrl: string }) => response.fileUrl,
      // Особый вариант кэширования - увеличенное время хранения данных
      keepUnusedDataFor: 1800 // 30 минут (по умолчанию 60 секунд)
    }),

    getFileContent: builder.query<FileContentResponse, string>({
      query: fileId => ({
        url: `/v1/files/${fileId}/content`,
        responseHandler: async response => {
          const arrayBuffer = await response.arrayBuffer();
          const extension = response.headers.get('Content-Type') || '';
          return { arrayBuffer, mimeType: extension };
        }
      }),
      keepUnusedDataFor: 600,
      transformResponse: (response: { arrayBuffer: ArrayBuffer; mimeType: string }) => {
        return {
          data: Array.from(new Uint8Array(response.arrayBuffer)),
          mimeType: response.mimeType
        };
      }
    }),

    getOldFileContent: builder.query<{ type: 'DATA_URL', content: string } | null, string>({
      query: (fileId) => ({
        url: `/v1/files/${fileId}/content`,
        responseHandler: async (response) => {
          const arrayBuffer = await response.arrayBuffer();
          // Конвертируем ArrayBuffer в base64 строку для сериализации
          const base64 = btoa(
            new Uint8Array(arrayBuffer)
              .reduce((data, byte) => data + String.fromCharCode(byte), '')
          );
          return { type: 'DATA_URL', content: base64 };
        },
      }),
      keepUnusedDataFor: 600,
    }),

    uploadFile: builder.mutation<FileInfoPreview, File>({
      query: file => {
        const formData = new FormData();
        formData.append('file', file);

        return {
          url: '/v1/files',
          method: 'POST',
          body: formData,
          formData: true
        };
      }
    })
  })
});

export const {
  useGetFileUrlQuery,
  useLazyGetFileUrlQuery,
  useGetOldFileContentQuery,
  useGetFileContentQuery,
  useLazyGetFileContentQuery,
  useUploadFileMutation
} = filesApi;
