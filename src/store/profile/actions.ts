import { createAsyncThunk } from '@reduxjs/toolkit';
import {BankDetailsData, GetBankDetailsParams, userApi} from 'services/api/userApi';
import {
  PROFILE_CREATE_BANK_DETAILS,
  PROFILE_CREATE_USER_INDIVIDUAL,
  PROFILE_CREATE_USER_ORGANIZATION,
  PROFILE_FINISH_DIADOC_AUTH,
  PROFILE_GET_BANK_DETAILS,
  PROFILE_GET_BANK_DETAILS_BY_ID,
  PROFILE_GET_DIADOC_LINK,
  PROFILE_GET_DIADOC_STATUS,
  PROFILE_GET_SIGN_LINK,
  PROFILE_GET_SIGN_STATUS,
  PROFILE_GET_USER_INDIVIDUAL,
  PROFILE_GET_USER_INDIVIDUAL_BY_ID,
  PROFILE_GET_USER_ORGANIZATION,
  PROFILE_GET_USER_ORGANIZATION_BY_ID,
  PROFILE_UPDATE_BANK_DETAILS,
  PROFILE_UPDATE_PASSWORD,
  PROFILE_UPDATE_USER_INDIVIDUAL,
  PROFILE_UPDATE_USER_ORGANIZATION,
} from './types';
import {
    CreateIndividualUserData,
    individualUserApi,
    UpdateIndividualUserData
} from "services/api/individualUserApi";
import {
    CreateOrganizationData,
    organizationApi,
    UpdateOrganizationData
} from "services/api/organizationApi";
import { konturApi } from "services/api/konturApi";

export const getUserIndividual = createAsyncThunk(PROFILE_GET_USER_INDIVIDUAL, async () => {
    const response = await individualUserApi.getIndividualUser();
    return response;
});

export const getUserIndividualById = createAsyncThunk(PROFILE_GET_USER_INDIVIDUAL_BY_ID,
    async (id: string) => {
        const response = await individualUserApi.getIndividualUserById(id);
        return response;
    });

export const getUserOrganization = createAsyncThunk(PROFILE_GET_USER_ORGANIZATION, async () => {
    const response = await organizationApi.getOrganization();
    return response;
});

export const getUserOrganizationById = createAsyncThunk(PROFILE_GET_USER_ORGANIZATION_BY_ID,
    async (id: string) => {
        const response = await organizationApi.getOrganizationById(id);
        return response;
    });

export const createUserIndividual = createAsyncThunk(
    PROFILE_CREATE_USER_INDIVIDUAL,
    async  (data: CreateIndividualUserData)  => {
        const response = await individualUserApi.createIndividualUser(data);
        return response;
    }
);

export const updateUserIndividual = createAsyncThunk(
    PROFILE_UPDATE_USER_INDIVIDUAL,
    async (data: UpdateIndividualUserData) => {
        const response = await individualUserApi.updateIndividualUser(data);
        return response;
    }
);

export const createUserOrganization = createAsyncThunk(
    PROFILE_CREATE_USER_ORGANIZATION,
    async (data: CreateOrganizationData )  => {
        const response = await organizationApi.createOrganization(data);
        return response;
    }
);

export const updateUserOrganization = createAsyncThunk(
    PROFILE_UPDATE_USER_ORGANIZATION,
    async (data: UpdateOrganizationData) => {
        const response = await organizationApi.updateOrganization(data);
        return response;
    }
);

export const getBankDetailsById = createAsyncThunk(PROFILE_GET_BANK_DETAILS_BY_ID,
    async ({ id, params } : { id: string, params: GetBankDetailsParams }) => {
        const response = await userApi.getBankDetailsById(id, params);
        return response;
    }
);

export const getBankDetails = createAsyncThunk(PROFILE_GET_BANK_DETAILS,
    async (params: GetBankDetailsParams) => {
        const response = await userApi.getBankDetails(params);
        return response;
    }
);

export const updateBankDetails = createAsyncThunk(PROFILE_UPDATE_BANK_DETAILS,
    async (data: BankDetailsData) => {
        const response = await userApi.updateBankDetails(data);
        return response;
    }
);

export const createBankDetails = createAsyncThunk(PROFILE_CREATE_BANK_DETAILS,
    async (data: BankDetailsData ) => {
        const response = await userApi.createBankDetails(data);
        return response;
    }
);

export const updatePassword = createAsyncThunk(
    PROFILE_UPDATE_PASSWORD,
    async ({ id, data }: { id: string; data: any }) => {
        const response = await userApi.updatePassword(id, data);
        return response;
    }
);

export const getDiadocStatus = createAsyncThunk(PROFILE_GET_DIADOC_STATUS,
    async () => {
        const response = await konturApi.getDiadocStatus();
        return response;
    }
)

export const getSignStatus = createAsyncThunk(PROFILE_GET_SIGN_STATUS,
    async () => {
        const response = await konturApi.getSignStatus();
        return response;
    }
)

export const getDiadocLink = createAsyncThunk(PROFILE_GET_DIADOC_LINK,
    async () => {
        const response = await konturApi.getDiadocLink();
        return response;
    }
)

export const getSignLink = createAsyncThunk(PROFILE_GET_SIGN_LINK,
    async () => {
        const response = await konturApi.getSignLink();
        return response;
    }
)

export const finishDiadocAuth = createAsyncThunk(PROFILE_FINISH_DIADOC_AUTH,
  async (code: string) => {
        const response = await konturApi.finishDiadocAuth(code);
        return response;
    }
)
