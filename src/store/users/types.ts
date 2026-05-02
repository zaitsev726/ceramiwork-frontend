import {
  AuthorityGround,
  EmailType,
  OrganizationPayload,
  Regions,
} from "../profile/types";
import { DetailsType, UserQueryResult } from "services/api/userApi";
import { UserStatus } from "../auth/types";
import { PartnerStatus, PartnerType, WorkType } from "services/api/partnersApi";

export const USER_GET = 'user/USER_GET';
export const USER_GET_COMMON = 'user/USER_GET_COMMON';
export const USER_GET_INDIVIDUAL = 'user/USER_GET_INDIVIDUAL';
export const USER_GET_ORGANIZATION = 'user/USER_GET_ORGANIZATION';
export const USER_GET_PARTNER = 'user/GET_PARTNER';
export const USER_GET_PARTNER_BY_AUTH_ID = 'user/GET_PARTNER_BY_AUTH_ID';
export const USER_GET_ALL = 'user/USER_GET_ALL';
export const USER_CREATE_LEGAL = 'user/CREATE_LEGAL';
export const USER_FETCH_DOCUMENTS = 'user/USER_FETCH_DOCUMENTS';
export const USER_FETCH_DOCUMENTS_V2 = 'user/USER_FETCH_DOCUMENTS_V2';
export const USER_FETCH_DOCUMENTS_PARTNERS = 'user/USER_FETCH_DOCUMENTS_PARTNERS';

export enum AccountType {
  individualUser = 'INDIVIDUAL_USER',
  legalUser = 'LEGAL_USER',
  blankUser = ''
}

export enum Roles {
  GUEST = 'GUEST',
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
  PARTNER = 'PARTNER'
}

export interface IUserData {
  id: string;
  role: Roles;
  name: string;
  organizationName: string;
  email: string;
  partnerType: PartnerType;
  organizationRegions: Regions[];
  individualRegion: Regions;
}

export interface ICommonUser {
  id: string;
  email: string;
  phoneNumber: string;
  roles: Roles;
  name: string;
  referralLink: string;
  accountType: AccountType;
  region: string;
}

export interface IIndividualUser {
  passportSeries: string;
  passportNumber: string;
  passportIssueDate: string;
  passportIssuedBy: string;
  residenceAddress: string;
}

export interface ILegalUser {
  orgName: string;
  inn: string;
  kpp: string;
  ogrn: string;
  bankName: string;
  bankAccount: string;
  correspondentAccount: string;
  bic: string;
}

export interface IUserProfile {
  commonUserData: ICommonUser;
  individualUserData: IIndividualUser;
  legalEntityUserData: ILegalUser;
}

export interface IUserProfileNew {
  authUserPreview: AuthUserPreview;
  individualUserPreview: IndividualUserPreview;
  organizationPreview: OrganizationPreview;
  partnerPreview: PartnerPreview;
}

export interface PartnerPreview {
  id: string;
  authUserId: string;
  organizationName:	string;
  ogrn: string;
  kpp: string;
  inn: string;
  phoneNumber: string;
  partnerType: PartnerType;
  workType: WorkType;
  regions: Regions;
  partnerStatus: PartnerStatus;
  responsiblePersonName: string;
  address: string;
}

export interface AuthUserPreview {
  id: string;
  roles: Roles;
  phoneNumber: string;
  email: string;
  referralLink: string;
  userStatus: UserStatus;
  emailConfirmationStatus: EmailType;
}

export interface IndividualUserPreview {
  authUserId: string;
  region: Regions;
  personal: PersonalData;
  bankAccountDetails: BankAccountDetails;
}

export interface PersonalData {
  id: string;
  name: string;
  inn: string;
  iian: string;
  dateOfBirth: string;
  residenceAddress: string;
  passport: PassportData;
}

export interface PassportData {
  series: string;
  number: string;
  issueDate: string;
  issuedBy: string;
}

export interface OrganizationPreview {
  authUserId: string;
  regions: Regions[];
  organization: Organization;
  bankAccountDetails: BankAccountDetails;
}

export interface BankAccountDetails {
  id: string;
  detailsType: DetailsType,
  bankAccount: string;
  correspondentAccount: string;
  bankName: string;
  inn: string;
  bic: string;
}

export interface ResponsiblePerson {
  name: string;
  authorityGround: AuthorityGround;
}

export interface Organization {
  id: string;
  name: string;
  legalAddress: string;
  inn: string;
  payload: OrganizationPayload;
  responsiblePerson: ResponsiblePerson;
}

export interface IUsersState {
  user: IUserProfile | null;
  userNew: IUserProfileNew;
  list: {
    data: UserQueryResult[];
    size: number;
  };
  documents: {
    data: [];
    totalPages: number;
    totalElements: number;
    pageSize: number;
    pageNum: number;
  };
  listSize: 0;
}
