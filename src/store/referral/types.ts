import { ReferralUsageResponse } from "services/api/referralApi";

export const REFERRAL_GET_INFO = 'referral/getInfo';
export const REFERRAL_SAVE_BANK_DETAILS = 'referral/saveBankDetails';
export const REFERRAL_USER = 'referral/getUserReferal';
export const REFERRAL_UPDATE_BANK_DETAILS = 'referral/updateBankDetails';
export const REFERRAL_GET_BANK_DETAILS = 'referral/getBankDetails';

export interface IReferral {
  info: {
    percent: number;
    referralLink: string;
    referralsCount: number;
    withdrawnAmount: number;
    availableAmount: number;
  };
  bankDetails: {
    id: string;
    bankAccount: string;
    correspondentAccount: string;
    bankName: string;
    INN: string;
    BIC: string;
  };
  userReferral: ReferralUsageResponse;
}
