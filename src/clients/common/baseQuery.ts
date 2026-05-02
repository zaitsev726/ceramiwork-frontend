import { fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import { API_BASE_URL } from '../../config';
import {TOKEN_STORAGE_KEY} from "../../common/constants";


/**
 * Базовый запрос для RTK Query с автоматическим добавлением токена
 */
export const baseQuery: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    const baseQueryWithAuth = fetchBaseQuery({
        baseUrl: API_BASE_URL,
        prepareHeaders: (headers) => {
            // Получаем токен из localStorage
            const token = localStorage.getItem(TOKEN_STORAGE_KEY)

            // Если токен существует, добавляем его в заголовок Authorization
            if (token) {
                headers.set('Authorization', `Bearer ${token}`)
            }

            return headers
        }
    })

    return baseQueryWithAuth(args, api, extraOptions)
}