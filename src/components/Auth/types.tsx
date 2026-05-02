export type AuthData = {
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type UserType = {
  isLegal: string;
  isIndividual: string;
};

export const isLegalUser = 'IS_LEGAL';
export const isIndividualUser = 'IS_INDIVIDUAL';

export const UserType = {
  isLegal: isLegalUser,
  isIndividualUser: isIndividualUser
};
