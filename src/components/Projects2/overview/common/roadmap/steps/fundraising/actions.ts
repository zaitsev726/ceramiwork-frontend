/**
 * Actions for FUNDRAISING step module
 *
 * Единственный источник истины для определения действий в долевом сборе
 */

import { InvestmentShareStatus, InvestmentShareViewPreview } from '@/clients/projects/shares';
import { ProjectStepResponse } from '@/clients/projects/steps';
import { ActionType, StepAction, USER_ROLE, UserRole } from '../../core/types';
import { FundraisingActionContext } from './types';

/**
 * Параметры для получения действия fundraising
 */
export interface GetFundraisingActionParams {
  share: InvestmentShareViewPreview;
  step?: ProjectStepResponse;
  currentUserRole: UserRole;
}

/**
 * Определяет текущее действие для доли в долевом сборе
 *
 * @param params - Контекст с данными о доле
 * @returns StepAction или null если нет действия
 */
export const getFundraisingAction = (params: GetFundraisingActionParams): StepAction | null => {
  const { share, step, currentUserRole } = params;
  const documentId = share.document?.fileId;

  // Контекст для передачи в ActionComponent
  const context: FundraisingActionContext = {
    share,
    step
  };

  // Действия определяются статусом доли
  switch (share.status) {
    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN:
      // Админ должен подписать документ
      if (currentUserRole === USER_ROLE.ADMIN && documentId) {
        return {
          type: ActionType.SIGN_DOCUMENT,
          title: 'Подписать договор долевого участия',
          description: `Доля №${share.publicId}: Требуется ваша подпись для договора`,
          payload: {
            documentId,
            shareId: share.id,
            stepId: step?.id,
            stepTitle: step?.title
          },
          context
        };
      }
      return null;

    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER:
      // Покупатель должен подписать документ
      if (currentUserRole === USER_ROLE.BUYER && documentId) {
        return {
          type: ActionType.SIGN_DOCUMENT,
          title: 'Подписать договор долевого участия',
          description: `Доля №${share.publicId}: Требуется ваша подпись в системе ЭДО`,
          payload: {
            documentId,
            shareId: share.id,
            stepId: step?.id,
            stepTitle: step?.title
          },
          context
        };
      }
      return null;

    case InvestmentShareStatus.AWAITING_MONEY:
      // Ожидается оплата
      if (currentUserRole === USER_ROLE.BUYER) {
        return {
          type: ActionType.SEND_MONEY,
          title: `Оплата доли №${share.publicId}`,
          description: 'Требуется выполнить денежный перевод',
          payload: {
            shareId: share.id,
            stepId: step?.id,
            stepTitle: step?.title
          },
          context
        };
      } else {
        // Админ должен подтвердить получение денег
        return {
          type: ActionType.CONFIRM_MONEY,
          title: `Подтвердить оплату доли №${share.publicId}`,
          description: 'Проверьте и подтвердите получение средств',
          payload: {
            shareId: share.id,
            stepId: step?.id,
            stepTitle: step?.title
          },
          context
        };
      }

    case InvestmentShareStatus.IN_PROGRESS:
    case InvestmentShareStatus.COMPLETED:
      // Доля в процессе или завершена - нет быстрых действий
      return null;

    default:
      return null;
  }
};
