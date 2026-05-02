import {EmailType} from "../profile/types";

export const AUTH_REGISTRATION = 'auth/registration';
export const AUTH_LOGIN = 'auth/login';
export const AUTH_USER_COMMON = 'auth/getUserCommon';
export const AUTH_UPDATE_USER_COMMON = 'auth/updateUserCommon';
export const AUTH_PASSWORD_RESTORE = 'auth/passwordRestore';
export const AUTH_SET_PASSWORD = 'auth/setPassword';
export const AUTH_REQUEST_EMAIL_CONFIRMATION = 'auth/requestEmailConfirmation';
export const AUTH_EMAIL_CONFIRMATION = 'auth/emailConfirmation';
export const AUTH_REFRESH_TOKEN = 'auth/refreshToken';

export enum Roles {
  GUEST = 'GUEST',
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN',
}

export enum UserStatus {
  INACTIVE = 'INACTIVE',
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED',
}

export interface IAuthState {
  token: string;
  refreshToken: string;
  emailToken: string | null;
  authUserPreview: AuthUserPreviewPayload;
}

export interface AuthUserPreviewPayload {
  id: string;
  userId: string;
  roles: Roles;
  phoneNumber: string;
  email: string;
  referralLink: string;
  status: UserStatus;
  emailConfirmationStatus: EmailType;
}

export interface RegistrationPayload {
  accessToken: string;
  refreshToken: string;
  authUserPreview: AuthUserPreviewPayload;
}

export interface LoginPayload {
  accessToken: string;
  refreshToken: string;
  userId: string;
}

export interface RefreshPayload {
  accessToken: string;
  refreshToken: string;
  userId: string;
}

export interface ILoginData {
  email: string;
  password: string;
}
