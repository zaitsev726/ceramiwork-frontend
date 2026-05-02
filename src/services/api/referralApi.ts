import { API_ROUTES } from 'config';
import { request } from './api';

export const referralApi = {
  getInfo: () => request.get<void>(API_ROUTES.referral.fetch),
  saveBankDetails: (data: any) => request.post<void>(API_ROUTES.referral.saveBankDetails, data),
  getUserReferral: (id: string) =>
    request.get<ReferralUsageResponse>(API_ROUTES.referral.userReferral.replace('{userId}', id)),
  updateBankDetails: (data: any, id: string) =>
    request.put<void>(API_ROUTES.referral.updateBankDetails.replace('{Id}', id), data),
  getBankDetails: () => request.get<void>(API_ROUTES.referral.getBankDetails),
};

export interface ReferralUsageResponse {
  referralInfoWithOrderData: ReferralInfoWithOrderData[];
  totalOrdersCount: number;
  totalOrdersAmount: number;
  totalIncome: number;
}

export interface ReferralInfoWithOrderData {
  id: string;
  number: number;
  timeCreated: string;
  amount: number;
  income: number;
}