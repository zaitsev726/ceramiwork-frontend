import {DetailsType} from "../../services/api/userApi";

export const PROFILE_GET_USER_ORGANIZATION = 'profile/getUserOrganization';
export const PROFILE_GET_USER_ORGANIZATION_BY_ID = 'profile/getUserOrganizationById';
export const PROFILE_GET_USER_INDIVIDUAL = 'profile/getUserIndividual';
export const PROFILE_GET_USER_INDIVIDUAL_BY_ID = 'profile/getUserIndividualById';
export const PROFILE_UPDATE_USER_INDIVIDUAL = ' profile/updateUserIndividual';
export const PROFILE_UPDATE_USER_ORGANIZATION = ' profile/updateUserOrganization';
export const PROFILE_GET_BANK_DETAILS_BY_ID = 'profile/getBankDetailsById';
export const PROFILE_GET_BANK_DETAILS = 'profile/getBankDetails';
export const PROFILE_UPDATE_BANK_DETAILS = 'profile/updateBankDetails';
export const PROFILE_CREATE_BANK_DETAILS = 'profile/createBankDetails';
export const PROFILE_CREATE_USER_INDIVIDUAL = ' profile/createUserIndividual';
export const PROFILE_CREATE_USER_ORGANIZATION = ' profile/createUserOrganization';
export const PROFILE_UPDATE_PASSWORD = 'profile/updatePassword';
export const PROFILE_GET_DIADOC_STATUS = 'profile/getDiadocStatus';
export const PROFILE_GET_SIGN_STATUS = 'profile/getSignStatus';
export const PROFILE_GET_DIADOC_LINK = 'profile/getDiadocLink';
export const PROFILE_GET_SIGN_LINK = 'profile/geSignLink';
export const PROFILE_FINISH_DIADOC_AUTH = 'profile/finishDiadocAuth';

export interface IProfile {
  accountDialog: boolean;
  warningDialog: boolean;
  isEditing: boolean;
  passwordEditing: boolean;
  role: string;
  accountType: AccountType;
  individualUserPreview: IndividualUserPreview;
  organizationPreview: OrganizationPreview;
  profileEditing: ProfileEditing;
  konturInfo: KonturInfo;
}

export interface ProfileEditing {
  isCommonEdit: boolean;
  isOrganizationEdit: boolean;
  isIndividualEdit: boolean;
  isBankEdit: boolean;
}

export enum AccountType {
  individualUser = 'INDIVIDUAL_USER',
  legalUser = 'LEGAL_ENTITY_USER',
  uncertainUser = 'UNCERTAIN'
}

export enum EmailType {
  CONFIRMED = 'CONFIRMED',
  UNCONFIRMED = 'UNCONFIRMED'
}

export interface UserData {
  id: string;
  accountType: AccountType | null;
}

export interface LandOrderData {
  orderData: {
    cartElementId: string;
    paymentMethod: string;
  };
  landData: {
    region: string;
    district: string;
    locality: string;
    cadastralNumber: string;
  };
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

export interface Organization {
  id: string;
  name: string;
  legalAddress: string;
  inn: string;
  responsiblePerson: ResponsiblePerson;
  payload: OrganizationPayload;
}

export interface OrganizationPayload {
  organizationType: OrganizationType | '';
  kpp: string;
  ogrn: string;
  ogrnip: string;
}

export interface ResponsiblePerson {
  name: string;
  authorityGround: AuthorityGround;
}

export enum AuthorityGround {
  ARTICLES_OF_ASSOCIATION = 'ARTICLES_OF_ASSOCIATION',
  POWER_OF_ATTORNEY = 'POWER_OF_ATTORNEY',
  OGRNIP = 'OGRNIP',
}

export enum AuthorityGroundMap {
  ARTICLES_OF_ASSOCIATION = 'Устав',
  POWER_OF_ATTORNEY = 'Доверенность',
  OGRNIP = 'ОГРНИП',
}

export enum OrganizationType {
  SOLO_ENTREPRENEUR = 'SOLO_ENTREPRENEUR',
  JURIDICAL_PERSON = 'JURIDICAL_PERSON',
}

export enum OrganizationMap {
  SOLO_ENTREPRENEUR = 'Индивидуальный предприниматель',
  JURIDICAL_PERSON = 'Юридическое лицо',
}

export enum Regions {
  MOSCOW = 'MOSCOW_REGION',
  TOMSK = 'TOMSK_REGION',
  NOVOSIBIRSK = 'NOVOSIBIRSK_REGION',
  LENINGRAD = 'LENINGRAD_REGION',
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

export interface KonturInfo {
  diadocStatus: KonturStatusType;
  signStatus: KonturStatusType;
  diadocLink: string;
  signLink: string;
  diadocCode: string;
}

export enum KonturStatusType {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROCESS = 'IN_PROCESS',
  FINISHED = 'FINISHED',
  ERROR = 'ERROR',
}
