import { createAsyncThunk } from '@reduxjs/toolkit';

import type { IUser } from 'models/user-auth.model';
import { authApi } from 'services/api/authApi';
import {
  UpdateAuthUserPreviewData,
  userApi
} from 'services/api/userApi';

import {
  AUTH_REGISTRATION,
  AUTH_LOGIN,
  AUTH_PASSWORD_RESTORE,
  AUTH_SET_PASSWORD,
  AUTH_REQUEST_EMAIL_CONFIRMATION,
  AUTH_EMAIL_CONFIRMATION,
  AUTH_REFRESH_TOKEN,
  AUTH_USER_COMMON,
  AUTH_UPDATE_USER_COMMON,
  AUTH_GET_CURRENT_PARTNER,
  ILoginData,
} from './types';
import {partnersApi} from "../../services/api/partnersApi";

export const registration = createAsyncThunk(AUTH_REGISTRATION, async (user: IUser) => {
  const response = await authApi.registration(user);
  return response;
});

export const login = createAsyncThunk(AUTH_LOGIN, async (user: ILoginData) => {
  const response = await authApi.login(user);
  return response;
});

export const getUserNew = createAsyncThunk(AUTH_USER_COMMON, async () => {
  const response = await userApi.getCommon();
  return response;
});

export const updateUserCommon = createAsyncThunk(AUTH_UPDATE_USER_COMMON,
    async ({ data }: { data: UpdateAuthUserPreviewData }) => {
      const response = await userApi.updateCommon(data);
      return response;
    }
);

export const restorePassword = createAsyncThunk(AUTH_PASSWORD_RESTORE,
    async (email: any) => {
  const response = await authApi.passwordRestore(email);
  return response;
});

export const setPassword = createAsyncThunk(AUTH_SET_PASSWORD, async (data: any) => {
  const response = await authApi.setPassword(data);
  return response;
});

export const requestEmailConfirmation = createAsyncThunk(
  AUTH_REQUEST_EMAIL_CONFIRMATION,
  async (id: string) => {
    const response = await authApi.requestEmailConfirmation(id);
    return response;
  }
);

export const emailConfirmation = createAsyncThunk(AUTH_EMAIL_CONFIRMATION, async token => {
  const response = await authApi.emailConfirmation({ token });
  return response;
});

export const refreshToken = createAsyncThunk(AUTH_REFRESH_TOKEN, async (refreshToken: string) => {
  const response = await authApi.refreshToken(refreshToken);
  return response;
});