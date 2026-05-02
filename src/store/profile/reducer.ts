import {
  createBankDetails,
  createUserIndividual,
  createUserOrganization,
  getBankDetails,
  getDiadocLink,
  getDiadocStatus,
  getSignLink,
  getSignStatus,
  getUserIndividual,
  getUserIndividualById,
  getUserOrganization,
  getUserOrganizationById,
  updateBankDetails,
  updateUserIndividual,
  updateUserOrganization
} from './actions';

import {
  AccountType,
  AuthorityGround,
  BankAccountDetails,
  IndividualUserPreview,
  IProfile,
  KonturStatusType,
  OrganizationPreview,
  OrganizationType,
} from './types';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DetailsType } from "services/api/userApi";
import { KonturLinkResponse, KonturStatusResponse } from "services/api/konturApi";

const initialState: IProfile = {
  accountDialog: false,
  warningDialog: false,
  isEditing: false,
  passwordEditing: false,
  accountType: AccountType.uncertainUser,
  individualUserPreview: {
    personal: {
      dateOfBirth: '',
      passport: {
        issueDate: '',
      }
    }
  },
  organizationPreview: {
    authUserId: '',
    regions: [],
    organization: {
      id: '',
      name: '',
      legalAddress: '',
      inn: '',
      responsiblePerson: {
        name: '',
        authorityGround: '',
      },
      payload: {
        organizationType: '',
        kpp: '',
        ogrn: '',
        ogrnip: '',
      }
    },
    bankAccountDetails: {
      id: '',
      detailsType: DetailsType.INDIVIDUAL_USER,
      bankAccount: '',
      correspondentAccount: '',
      bankName: '',
      inn: '',
      bic: '',
    },
  },
  profileEditing: {
    isCommonEdit: false,
    isOrganizationEdit: false,
    isIndividualEdit: false,
    isBankEdit: false,
  },
  konturInfo: {
    diadocStatus: KonturStatusType.NOT_STARTED,
    signStatus: KonturStatusType.NOT_STARTED,
    diadocLink: '',
    signLink: '',
    diadocCode: '',
  },
};

export const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setIsEditing(state) {
      state.isEditing = !state.isEditing;
    },
    setPasswordEditing(state) {
      state.passwordEditing = !state.passwordEditing;
    },
    setAccountDialog(state) {
      state.accountDialog = !state.accountDialog;
    },
    setWarningDialog(state) {
      state.warningDialog = !state.warningDialog;
    },
    setIsCommonEdit(state) {
      state.profileEditing.isCommonEdit = !state.profileEditing.isCommonEdit;
    },
    setIsOrganizationEdit(state) {
      state.profileEditing.isOrganizationEdit = !state.profileEditing.isOrganizationEdit;
    },
    setIsIndividualEdit(state) {
      state.profileEditing.isIndividualEdit = !state.profileEditing.isIndividualEdit;
    },
    setIsBankEdit(state) {
      state.profileEditing.isBankEdit = !state.profileEditing.isBankEdit;
    },
    setAccountType(state, action: PayloadAction<string>) {
      state.accountType = action.payload as AccountType;
    },
    clearStore(state) {
      state = initialState;
    },
    setDiadocStatus(state, action: PayloadAction<KonturStatusType>) {
      state.konturInfo.diadocStatus = action.payload;
    },
    setDiadocCode(state, action: PayloadAction<string>) {
      state.konturInfo.diadocCode = action.payload;
    },
    clearDiadocCode(state) {
      state.konturInfo.diadocCode = initialState.konturInfo.diadocCode;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(getUserIndividual.fulfilled, (state, action: PayloadAction<IndividualUserPreview>) => {
        state.individualUserPreview = action.payload;
      })
      .addCase(getUserIndividualById.fulfilled, (state, action: PayloadAction<IndividualUserPreview>) => {
        state.individualUserPreview = action.payload;
      })
      .addCase(getUserOrganization.fulfilled, (state, action: PayloadAction<OrganizationPreview>) => {
        state.organizationPreview = action.payload;
      })
      .addCase(getUserOrganizationById.fulfilled, (state, action: PayloadAction<OrganizationPreview>) => {
        state.organizationPreview = action.payload;
      })
      .addCase(updateUserIndividual.fulfilled, (state, action: PayloadAction<IndividualUserPreview>) => {
        state.individualUserPreview = action.payload;
      })
      .addCase(updateUserOrganization.fulfilled, (state, action: PayloadAction<OrganizationPreview>) => {
        state.organizationPreview = action.payload;
      })
      .addCase(createUserIndividual.fulfilled, (state, action: PayloadAction<IndividualUserPreview>) => {
        state.individualUserPreview = action.payload;
      })
      .addCase(createUserOrganization.fulfilled, (state, action: PayloadAction<OrganizationPreview>) => {
        state.organizationPreview = action.payload;
      })
      .addCase(getBankDetails.fulfilled, (state, action: PayloadAction<BankAccountDetails>) => {
        if (action?.payload?.detailsType === DetailsType.LEGAL_ENTITY_USER) {
          state.organizationPreview.bankAccountDetails = action?.payload;
        } else if (action?.payload?.detailsType === DetailsType.INDIVIDUAL_USER) {
          state.individualUserPreview.bankAccountDetails = action?.payload;
        }
      })
      .addCase(updateBankDetails.fulfilled, (state, action: PayloadAction<BankAccountDetails>) => {
        if (action?.payload?.detailsType === DetailsType.LEGAL_ENTITY_USER) {
          state.organizationPreview.bankAccountDetails = action?.payload;
        } else if (action?.payload?.detailsType === DetailsType.INDIVIDUAL_USER) {
          state.individualUserPreview.bankAccountDetails = action?.payload;
        }
      })
      .addCase(createBankDetails.fulfilled, (state, action: PayloadAction<BankAccountDetails>) => {
        if (action?.payload?.detailsType === DetailsType.LEGAL_ENTITY_USER) {
          state.organizationPreview.bankAccountDetails = action?.payload;
        } else if (action?.payload?.detailsType === DetailsType.INDIVIDUAL_USER) {
          state.individualUserPreview.bankAccountDetails = action?.payload;
        }
      })
      .addCase(getDiadocStatus.fulfilled, (state, action: PayloadAction<KonturStatusResponse>) => {
          state.konturInfo.diadocStatus = action?.payload.status;
      })
      .addCase(getSignStatus.fulfilled, (state, action: PayloadAction<KonturStatusResponse>) => {
          state.konturInfo.signStatus = action?.payload.status;
      })
      .addCase(getDiadocLink.fulfilled, (state, action: PayloadAction<string>) => {
          state.konturInfo.diadocLink = action?.payload;
      })
      .addCase(getSignLink.fulfilled, (state, action: PayloadAction<string>) => {
          state.konturInfo.signLink = action?.payload;
      })
  }
});

export const {
  setIsEditing,
  clearStore,
  setAccountDialog,
  setAccountType,
  setIsCommonEdit,
  setIsIndividualEdit,
  setIsOrganizationEdit,
  setIsBankEdit,
  setDiadocStatus,
  setDiadocCode,
  clearDiadocCode
} = profileSlice.actions;

export default profileSlice.reducer;
