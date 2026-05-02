import { createAsyncThunk } from '@reduxjs/toolkit';

import { userApi } from 'services/api/userApi';
import { documentsApi } from 'services/api/documentsApi';

import {
    USER_GET_ALL,
    USER_FETCH_DOCUMENTS,
    USER_FETCH_DOCUMENTS_PARTNERS,
    USER_GET_INDIVIDUAL,
    USER_GET_ORGANIZATION,
    USER_GET_COMMON,
    USER_GET_PARTNER,
    USER_GET_PARTNER_BY_AUTH_ID,
} from './types';
import { individualUserApi } from "services/api/individualUserApi";
import { organizationApi } from "services/api/organizationApi";
import { partnersApi } from "services/api/partnersApi";

export const getUserCommonById = createAsyncThunk(USER_GET_COMMON,
    async (id: string) => {
    const response = await userApi.getUserById(id);
    return response;
});

export const getUserIndividualData = createAsyncThunk(USER_GET_INDIVIDUAL,
    async (id: string) => {
    const response = await individualUserApi.getIndividualUserById(id);
    return response
})

export const getUserOrganizationData = createAsyncThunk(USER_GET_ORGANIZATION,
    async (id: string) => {
        const response = await organizationApi.getOrganizationById(id);
    return response;
})

export const getPartnerInfo = createAsyncThunk(USER_GET_PARTNER, async (id: any) => {
    const response = await partnersApi.getPartnerInfo(id);
    return response;
});

export const getPartnerByAuthId = createAsyncThunk(USER_GET_PARTNER_BY_AUTH_ID, async (id: any) => {
    const response = await partnersApi.getPartnerByAuthId(id);
    return response;
});

export const getAllUsers = createAsyncThunk(USER_GET_ALL, async (params: object) => {
  const response = await userApi.getAllUsers(params);
  return response;
});

export const getUserDocuments = createAsyncThunk(USER_FETCH_DOCUMENTS, async (params: any) => {
  const response = await userApi.getUserDocuments(params);
  return response;
});

export const getPartnerDocuments = createAsyncThunk(
  USER_FETCH_DOCUMENTS_PARTNERS,
  async (params: any) => {
    const response = await documentsApi.getFilledDocuments(params);
    return response;
  }
);
