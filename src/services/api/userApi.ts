import { request } from './api';
import { API_ROUTES } from 'config';
import {AuthUserPreviewPayload} from "../../store/auth/types";
import {BankAccountDetails, Regions} from "../../store/profile/types";
import {AuthUserPreview} from "../../store/users/types";
import {bool} from "yup";

export const userApi = {
  updatePassword: (id: string, data: any) =>
    request.put<void>(API_ROUTES.user.updatePassword.replace('{authUserId}', id), data),
  getAllUsers: (params: object) => request.get<PageUserQueryResult>(API_ROUTES.user.all, params),
  getUserDocuments: (params: any) =>
      request.get<void>(API_ROUTES.documents.getUserDocuments, params),
  getCommon: () => request.get<AuthUserPreviewPayload>(API_ROUTES.user.getCommon),
  updateCommon: (data: UpdateAuthUserPreviewData) =>
      request.put<AuthUserPreviewPayload>(API_ROUTES.user.updateCommon, data),
  getUserById: (id: string) => request.get<AuthUserPreview>(API_ROUTES.user.byId.replace('{userId}', id)),
  getBankDetailsById: (id: string, params: GetBankDetailsParams ) =>
      request.get<BankAccountDetails>(API_ROUTES.user.getBankDetailsById.replace('{authUserId}', id), params),
  getBankDetails: (params: GetBankDetailsParams ) =>
      request.get<BankAccountDetails>(API_ROUTES.user.getBankDetails, params),
  updateBankDetails: (data: BankDetailsData) =>
      request.put<BankAccountDetails>(API_ROUTES.user.updateBankDetails, data),
  createBankDetails: (data: BankDetailsData) =>
      request.post<BankAccountDetails>(API_ROUTES.user.createBankDetails, data),
};

export interface UpdateAuthUserPreviewData {
  email: string,
  phoneNumber: string,
}

export interface GetBankDetailsParams {
  type: DetailsType
}

export enum DetailsType {
  LEGAL_ENTITY_USER = 'ORGANIZATION',
  INDIVIDUAL_USER = 'INDIVIDUAL',
}

export interface BankDetailsData {
  detailsType: DetailsType,
  bankAccount: string;
  bankCorrespondentAccount: string;
  bankName: string;
  bankInn: string;
  bankBic: string;
}

export interface PageUserQueryResult {
  totalElements: number;
  totalPages: number;
  pageable: PageableObject;
  numberOfElements: number;
  size: number;
  content: UserQueryResult[];
  number: number;
  sort : SortObject[];
  first: boolean;
  last: boolean;
  empty: boolean;
  data: UserQueryResult[];
  pageNum: number;
}

export interface PageableObject {
  paged: boolean;
  unpaged: boolean;
  pageNumber: number;
  pageSize: number;
  offset: number;
  sort: SortObject;
}

export interface UserQueryResult {
  id: string;
  role: UserQueryRoles;
  name: string;
  organizationName: string;
  email: string;
  partnerType: UserQueryPartnerTypes;
  organizationRegions: Regions[];
  individualRegion: Regions;
}

export interface SortObject {
  direction: string;
  nullHandling: string;
  ascending: boolean;
  property: string;
  ignoreCase: boolean;
}

export enum UserQueryRoles {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
  PARTNER = 'PARTNER',
}

export enum UserQueryPartnerTypes {
  LOGISTIC = 'LOGISTIC',
  PROVIDER = 'PROVIDER',
  REPRESENTATIVE = 'REPRESENTATIVE',
  REALTOR = 'REALTOR',
  CONTRACTOR = 'CONTRACTOR',
}