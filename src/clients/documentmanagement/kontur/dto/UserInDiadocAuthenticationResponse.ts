import { AuthenticationStatus } from './AuthenticationStatus';

/**
 * Данные о авторизации пользователя в системе ЭДО Диадок
 */
export interface UserInDiadocAuthenticationResponse {
  /**
   * Статус авторизации
   */
  status: AuthenticationStatus;
}

