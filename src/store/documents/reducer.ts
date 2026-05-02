import { createSlice } from '@reduxjs/toolkit';

import { IDocumentsState, UserInSignAuthenticationStatuses, SignProcessStatus } from './types';

import {
  getDocuments,
  saveDocuments,
  getDocumentFile,
  removeDocumentTemplate,
  getOrdersTemplateDocuments,
  addTemplatesForOrder,
  getOrdersTemplateDocumentsForPartners,
  checkSignIdentity,
  getSignUrl,
  getDocumentById,
  getOrderDocuments,
  fetchPartnerOrderDocuments,
} from './actions';
import { getUserDocuments } from "store/users/actions";

const initialDocuments: IDocumentsState = {
  documents: {
    data: [],
    totalPages: 1,
    totalElements: 0,
    pageSize: 1,
    pageNum: 1
  },
  customerDocuments: [],
  orderDocuments: {
    data: [],
  },
  currentDocument: {
    fileNameData: {
      name: '',
      extension: '',
    },
    data: []
  },
  signStatus: UserInSignAuthenticationStatuses.NOT_STARTED,
  signAuthUrl: '',
  signProcessStatus: UserInSignAuthenticationStatuses.NOT_STARTED
};

const documentsSlice = createSlice({
  name: 'documents',
  initialState: initialDocuments,
  reducers: {
    setSignStatus(state, action) {
      state.signProcessStatus = action.payload as
        | UserInSignAuthenticationStatuses
        | SignProcessStatus;
    },
    clearCurrentDocument(state) {
      state.currentDocument = {
        fileNameData: {
          name: '',
          extension: '',
        },
        data: []};
    }
  },
  extraReducers: builder => {
    builder
      .addCase(getDocuments.fulfilled, (state, { payload }) => {
        const { data, pageNum, totalElements } = payload;
        if (pageNum === 0) {
          state.documents.data = data;
        } else {
          state.documents.data = state.documents.data.concat(data);
        }

        state.documents.totalElements = totalElements;
      })
      .addCase(saveDocuments.fulfilled, (state, { payload }) => {})
      .addCase(getDocumentFile.fulfilled, (state, { payload }) => {
        state.currentDocument = payload;
      })
      .addCase(removeDocumentTemplate.fulfilled, (state, { payload }) => {})
      .addCase(getUserDocuments.fulfilled, (state, { payload }) => {
        const { data, pageNum, totalElements } = payload;
        if (pageNum === 0) {
          state.documents.data = data;
        } else {
          state.documents.data = state.documents.data.concat(data);
        }

        state.documents.totalElements = totalElements;
      })
      .addCase(getDocumentById.fulfilled, (state, { payload }) => {
        state.currentDocument = payload;
      })
      .addCase(getOrdersTemplateDocuments.fulfilled, (state, { payload }) => {
        state.customerDocuments = payload?.data;
      })
      .addCase(fetchPartnerOrderDocuments.fulfilled, (state, { payload }) => {
        const { data, pageNum, totalElements } = payload;
        if (pageNum === 0) {
          state.orderDocuments.data = data;
        } else {
          state.orderDocuments.data = state.orderDocuments.data.concat(data);
        }

        state.orderDocuments.totalElements = totalElements;
      })
      .addCase(addTemplatesForOrder.fulfilled, (state, { payload }) => {})
      .addCase(getOrdersTemplateDocumentsForPartners.fulfilled, (state, { payload }) => {
        state.customerDocuments = payload?.data;
      })
      .addCase(getOrderDocuments.fulfilled, (state, { payload }) => {
        const { data, pageNum, totalElements } = payload;
        if (pageNum === 0) {
          state.orderDocuments.data = data;
        } else {
          state.orderDocuments.data = state.orderDocuments.data.concat(data);
        }

        state.orderDocuments.totalElements = totalElements;
      })
      .addCase(checkSignIdentity.fulfilled, (state, { payload: { status } }) => {
        state.signStatus = status as UserInSignAuthenticationStatuses;
      })
      .addCase(getSignUrl.fulfilled, (state, { payload }) => {
        state.signAuthUrl = payload;
      });
  }
});

export const { setSignStatus, clearCurrentDocument } = documentsSlice.actions;

export default documentsSlice.reducer;
