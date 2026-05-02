import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query'
import { Mutex } from 'async-mutex'
import { baseQuery } from '@/clients/common/baseQuery';
import { dropState, setTokensAfterRefresh } from '@/store/auth/reducer';
import { REFRESH_TOKEN_STORAGE_KEY, TOKEN_STORAGE_KEY } from '@/common/constants';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '@/config';

const mutex = new Mutex()

const noAuthQuery = fetchBaseQuery({baseUrl: API_BASE_URL});

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // wait until the mutex is available without locking it
  await mutex.waitForUnlock()
  let result = await baseQuery(args, api, extraOptions)
  if (result.error && result.error.status === 401) {
    // checking whether the mutex is locked
    if (!mutex.isLocked()) {
      const release = await mutex.acquire()
      const refreshToken = localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY);

      try {
        const refreshResult = await noAuthQuery(
          {
            url: '/v1/user/refresh',
            method: 'POST',
            body: { refreshToken: refreshToken }
          },
          api,
          extraOptions
        )
        if (refreshResult.data) {
          api.dispatch(setTokensAfterRefresh(refreshResult.data))
          // retry the initial query
          result = await baseQuery(args, api, extraOptions)
        } else {
          api.dispatch(dropState())
        }
      } finally {
        // release must be called once the mutex should be released again.
        release()
      }
    } else {
      // wait until the mutex is available without locking it
      await mutex.waitForUnlock()
      result = await baseQuery(args, api, extraOptions)
    }
  }
  return result
}