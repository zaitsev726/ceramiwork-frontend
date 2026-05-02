import { DocumentParticipantUserType } from './DocumentParticipantUserType';
import { DocumentParticipantActionType } from './DocumentParticipantActionType';

/**
 * Данные об участнике документа
 */
export interface ParticipantData {
  /**
   * Идентификатор пользователя - участника
   */
  authUserId: string;

  /**
   * Тип пользователя - участника
   */
  userType: DocumentParticipantUserType;

  /**
   * Тип действия участника документа
   */
  actionType: DocumentParticipantActionType;

  /**
   * Порядок участия подписанта в документе
   * Для не подписанта не определен
   */
  participationOrder?: number;

  /**
   * Флаг, указывающий на то, подписал ли пользователь документ
   * Для не подписанта не определен
   */
  signed: boolean;
}