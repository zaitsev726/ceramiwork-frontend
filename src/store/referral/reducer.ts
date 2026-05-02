import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { IReferral } from './types';
import { getBankDetails, getReferralInfo, getUserReferral } from './actions';

const initialState: IReferral = {
  info: {
    percent: 0,
    referralLink: '',
    referralsCount: 0,
    withdrawnAmount: 0,
    availableAmount: 0
  },
  userReferral: {
    referralInfoWithOrderData: [],
    totalOrdersCount: 0,
    totalOrdersAmount: 0,
    totalIncome: 0,
  },
  bankDetails: {
    id: '',
    bankAccount: '',
    correspondentAccount: '',
    bankName: '',
    INN: '',
    BIC: '',
  }
};

export const referralSlice = createSlice({
  name: 'referral',
  initialState,
  reducers: {},
  extraReducers: builder =>
    builder
      .addCase(getReferralInfo.fulfilled, (state, action: PayloadAction<any>) => {
        state.info = action.payload;
      })
      .addCase(getUserReferral.fulfilled, (state, action: PayloadAction<any>) => {
        state.userReferral = action.payload;
      })
      .addCase(getBankDetails.fulfilled, (state, action: PayloadAction<any>) => {
        state.bankDetails = action.payload;
      })
});

export default referralSlice.reducer;
