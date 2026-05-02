import { createApi } from '@reduxjs/toolkit/query/react';
import { UserInDiadocAuthenticationResponse } from './dto/UserInDiadocAuthenticationResponse';
import { DiadocAuthenticationLinkResponse } from './dto/DiadocAuthenticationLinkResponse';
import { baseQuery } from '../../common/baseQuery';

export const diadocApi = createApi({
  reducerPath: 'diadocApi',
  baseQuery: baseQuery,
  tagTypes: ['DiadocAuth'],
  endpoints: builder => ({
    getCurrentUserAuthenticationStatus: builder.query<UserInDiadocAuthenticationResponse, void>({
      query: () => 'v1/integrations/kontur/diadoc/authorization/status',
      providesTags: ['DiadocAuth']
    }),

    getAuthenticationLink: builder.query<DiadocAuthenticationLinkResponse, void>({
      query: () => 'v1/integrations/kontur/diadoc/authorization/auth-url'
    }),

    finishAuthentication: builder.mutation<boolean, { code: string }>({
      query: ({ code }) => ({
        url: 'v1/integrations/kontur/diadoc/authorization/action/finish',
        method: 'POST',
        params: { code }
      }),
      invalidatesTags: ['DiadocAuth']
    })
  })
});

export const {
  useGetCurrentUserAuthenticationStatusQuery,
  useGetAuthenticationLinkQuery,
  useFinishAuthenticationMutation
} = diadocApi;
