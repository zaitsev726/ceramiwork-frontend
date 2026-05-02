/**
 * Action logic for LAND_PLOT step module
 *
 * Единственный источник истины для определения действий LAND_PLOT
 */

import { InvestmentShareStatus } from '@/clients/projects/shares';
import { ActionType, StepAction, UserRole } from '../../core/types';
import { LandPlotShare, LandPlotStep } from './types';
import { getBuyerInstruction, INSTRUCTIONS, LAND_PLOT_ACTION_PRIORITY } from './constants';
import { LandPlotSignatureConfirm } from './components/LandPlotSignatureConfirm';
import { MoneyTransferAction } from '../../shared/MoneyTransfer';

/**
 * Определение действия для этапа LAND_PLOT
 *
 * @param share - Доля участника
 * @param step - Этап дорожной карты
 * @param role - Роль текущего пользователя
 * @returns StepAction если действие требуется, null если нет
 */
export const getLandPlotAction = (
  share: LandPlotShare,
  step: LandPlotStep,
  role: UserRole
): StepAction | null => {
  const stepTitle = step.title || 'Покупка земли';
  const documentId = share.document?.fileId;
  const participationType = share.participant?.participationType;

  switch (share.status) {
    // =========================================================================
    // Ожидание подписи контрагента (действие админа)
    // =========================================================================
    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN:
      if (role !== 'ADMIN') return null;

      return {
        type: ActionType.CONFIRM_SIGNATURE,
        priority: LAND_PLOT_ACTION_PRIORITY,
        actor: 'ADMIN',
        title: 'Подтвердить подпись контрагента',
        description: `Этап "${stepTitle}"`,
        instruction: INSTRUCTIONS.ADMIN_CONFIRM_COUNTERPARTY,
        payload: {
          stepId: step.id,
          stepTitle,
          shareId: share.id,
          documentId
        },
        ActionComponent: LandPlotSignatureConfirm
      };

    // =========================================================================
    // Ожидание подписи покупателя (действие покупателя)
    // =========================================================================
    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER:
      if (role !== 'BUYER') return null;

      return {
        type: ActionType.CONFIRM_SIGNATURE,
        priority: LAND_PLOT_ACTION_PRIORITY,
        actor: 'BUYER',
        title: 'Подтвердить вашу подпись',
        description: `Этап "${stepTitle}"`,
        instruction: getBuyerInstruction(participationType),
        payload: {
          stepId: step.id,
          stepTitle,
          shareId: share.id,
          documentId
        },
        ActionComponent: LandPlotSignatureConfirm
      };

    // =========================================================================
    // Ожидание оплаты
    // =========================================================================
    case InvestmentShareStatus.AWAITING_MONEY:
      return {
        type: role === 'BUYER' ? ActionType.SEND_MONEY : ActionType.CONFIRM_MONEY,
        priority: LAND_PLOT_ACTION_PRIORITY - 10, // Чуть ниже приоритет чем подписание
        actor: role,
        title: role === 'BUYER' ? 'Оплата земельного участка' : 'Подтвердить оплату земли',
        description: `Этап "${stepTitle}"`,
        payload: {
          stepId: step.id,
          stepTitle,
          shareId: share.id
        },
        ActionComponent: MoneyTransferAction
      };

    // =========================================================================
    // Этап в процессе или завершен - нет действий
    // =========================================================================
    case InvestmentShareStatus.IN_PROGRESS:
    case InvestmentShareStatus.COMPLETED:
      return null;

    default:
      return null;
  }
};
