import { createAsyncThunk } from '@reduxjs/toolkit';
import { documentsApi } from 'services/api/documentsApi';
import {
    DOCUMENTS_GET_LIST,
    DOCUMENTS_SAVE,
    DOCUMENTS_GET_FILE,
    DOCUMENTS_REMOVE_FILE,
    DOCUMENTS_FETCH_FILLED,
    DOCUMENTS_FETCH_ORDERS_FOR_CUSTOMER,
    DOCUMENTS_ADD_FOR_ORDER,
    DOCUMENTS_GET_PARTNERS_DOCUMENTS,
    DOCUMENTS_CHECK_SIGN_IDENTITY,
    DOCUMENTS_GET_SIGN_URL,
    DOCUMENTS_FINISH_SIGN_AUTH,
    DOCUMENTS_FETCH_ORDERS_FOR_PARTNER,
    DOCUMENTS_CHANGE_VISIBILITY,
    DOCUMENTS_FETCH_FILE_BY_ID,
    DOCUMENTS_GET_FROM_ORDER,
} from './types';

import { partnersApi } from "services/api/partnersApi";

export const getDocuments = createAsyncThunk(DOCUMENTS_GET_LIST, async (params: any) => {
  const response = await documentsApi.getDocuments(params);
  return response;
});

export const saveDocuments = createAsyncThunk(DOCUMENTS_SAVE, async (params: any) => {
  const response = await documentsApi.saveDocuments(params);
  return response;
});

export const getDocumentFile = createAsyncThunk(DOCUMENTS_GET_FILE, async (id: any) => {
  const response = await documentsApi.getDocumentsFile(id);
  return response;
});

export const removeDocumentTemplate = createAsyncThunk(DOCUMENTS_REMOVE_FILE, async (id: any) => {
  const response = await documentsApi.removeDocumentTemplate(id);
  return response;
});

export const getFilledDocuments = createAsyncThunk(DOCUMENTS_FETCH_FILLED, async (params: any) => {
  const response = await documentsApi.getFilledDocuments(params);
  return response;
});

export const getDocumentById = createAsyncThunk(
    DOCUMENTS_FETCH_FILE_BY_ID,
    async (id: string) => {
        const response = await documentsApi.getDocumentById(id);
        return response;
    }
);

export const getOrderDocuments = createAsyncThunk(
    DOCUMENTS_GET_FROM_ORDER,
    async ({ id, params }: ({id: string, params: any})) => {
        const response = await documentsApi.getOrderDocuments(id, params);
        return response;
    }
);

export const getOrdersTemplateDocuments = createAsyncThunk(
  DOCUMENTS_FETCH_ORDERS_FOR_CUSTOMER,
  async params => {
    const response = await documentsApi.getOrdersTemplateDocuments(params);
    return response;
  }
);

export const fetchPartnerOrderDocuments = createAsyncThunk(
    DOCUMENTS_FETCH_ORDERS_FOR_PARTNER,
    async ({id, params} : {id: string, params: any}) => {
        const response = await partnersApi.fetchOrderDocuments(id, params);
        return response;
    }
);

export const addTemplatesForOrder = createAsyncThunk(
  DOCUMENTS_ADD_FOR_ORDER,
  async ({ id, params }: ({id: string, params: any})) => {
    const response = await documentsApi.addTemplatesForOrder(id, params);
    return response;
  }
);

export const changeVisibility = createAsyncThunk(
    DOCUMENTS_CHANGE_VISIBILITY,
    async id => {
        const response = await documentsApi.changeVisibility(id);
        return response;
    }
);

export const getOrdersTemplateDocumentsForPartners = createAsyncThunk(
  DOCUMENTS_GET_PARTNERS_DOCUMENTS,
  async ({ id, params }) => {
    const response = await documentsApi.getOrdersTemplateDocumentsForPartners(id, params);
    return response;
  }
);

export const checkSignIdentity = createAsyncThunk(DOCUMENTS_CHECK_SIGN_IDENTITY, async () => {
  const response = await documentsApi.checkSignIdentity();
  return response;
});

export const getSignUrl = createAsyncThunk(DOCUMENTS_GET_SIGN_URL, async () => {
  const response = await documentsApi.getSignUrl();
  return response;
});

export const finishSignAuth = createAsyncThunk(DOCUMENTS_FINISH_SIGN_AUTH, async () => {
  const response = await documentsApi.finishSignAuth();
  return response;
});

export const signDocument = createAsyncThunk(DOCUMENTS_FINISH_SIGN_AUTH, async ( id: string ) => {
  const response = await documentsApi.signDocument(id);
  return response;
});
