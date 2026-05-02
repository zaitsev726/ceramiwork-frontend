import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import {
  AuthUserPreview,
  IndividualUserPreview,
  IUserProfile,
  IUsersState,
  OrganizationPreview,
  PartnerPreview
} from './types';

import {
  getAllUsers,
  getPartnerByAuthId,
  getPartnerDocuments,
  getPartnerInfo,
  getUserCommonById,
  getUserDocuments,
  getUserIndividualData,
  getUserOrganizationData
} from './actions';

import { DetailsType, PageUserQueryResult } from "services/api/userApi";
import { getBankDetailsById } from "store/profile/actions";
import { BankAccountDetails } from "store/profile/types";

const initialUsers: IUsersState = {
  list: {
    data: [],
    size: 0
  },
  documents: {
    data: [],
    totalPages: 1,
    totalElements: 0,
    pageSize: 1,
    pageNum: 1
  },
  listSize: 0,
  user: null as IUserProfile,
  userNew: {},
};

const usersSlice = createSlice({
  name: 'users',
  initialState: initialUsers,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getAllUsers.fulfilled, (state, action: PayloadAction<PageUserQueryResult>) => {
        if (!action.payload?.pageNum) {
          state.list.data = action.payload?.data;
        } else {
          state.list.data = state.list.data.concat(action.payload?.data);
        }
        state.list.size = action.payload?.totalElements;
      })
      .addCase(getUserDocuments.fulfilled, (state, { payload }) => {
        const { data, pageNum, totalElements } = payload;
        if (pageNum === 0) {
          state.documents.data = data;
        } else {
          state.documents.data = state.documents.data.concat(data);
        }
        state.documents.totalElements = totalElements;
      })
      .addCase(getPartnerDocuments.fulfilled, (state, { payload }) => {
        const { data, pageNum, totalElements } = payload;
        if (pageNum === 0) {
          state.documents.data = data;
        } else {
          state.documents.data = state.documents.data.concat(data);
        }
        state.documents.totalElements = totalElements;
      })
      .addCase(getUserCommonById.fulfilled, (state, action: PayloadAction<AuthUserPreview>) => {
        state.userNew.authUserPreview = action?.payload;
      })
      .addCase(getUserIndividualData.fulfilled, (state, action: PayloadAction<IndividualUserPreview>) => {
        state.userNew.individualUserPreview = action?.payload;
      })
      .addCase(getUserOrganizationData.fulfilled, (state, action: PayloadAction<OrganizationPreview>) => {
        state.userNew.organizationPreview = action?.payload;
      })
      .addCase(getPartnerInfo.fulfilled, (state, action: PayloadAction<PartnerPreview>) => {
        state.userNew.partnerPreview = action?.payload;
      })
      .addCase(getPartnerByAuthId.fulfilled, (state, action: PayloadAction<PartnerPreview>) => {
        state.userNew.partnerPreview = action?.payload;
      })
      .addCase(getBankDetailsById.fulfilled, (state, action: PayloadAction<BankAccountDetails>) => {
        if (action?.payload.detailsType === DetailsType.INDIVIDUAL_USER) {
          state.userNew.individualUserPreview.bankAccountDetails = action?.payload
        } else {
          state.userNew.organizationPreview.bankAccountDetails = action?.payload;
        }
      })
  }
});

export default usersSlice.reducer;
