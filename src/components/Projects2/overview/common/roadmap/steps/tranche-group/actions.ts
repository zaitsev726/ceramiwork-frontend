/**
 * Actions for TRANCHE_GROUP step module
 *
 * Единственный источник истины для определения действий в траншевых группах
 */

import { ActViewPreview, InvestmentShareStatus, InvestmentShareViewPreview } from '@/clients/projects/shares';
import { ProjectStepResponse, TrancheResponse, TrancheStatus } from '@/clients/projects/steps';
import { ActionType, StepAction, USER_ROLE, UserRole } from '../../core/types';
import { TrancheGroupActionContext } from './types';
import { DocumentSignerAction } from '../../shared/DocumentSigner';
import { MoneyTransferAction } from '../../shared/MoneyTransfer';

/**
 * Контекст для определения действия в траншевой группе
 */
export interface GetTrancheGroupActionParams {
  shares: InvestmentShareViewPreview[];
  tranches: TrancheResponse[];
  acts: ActViewPreview[];
  steps: ProjectStepResponse[];
  currentUserRole: UserRole;
}

/**
 * Определяет текущее действие для траншевой группы
 *
 * @param params - Контекст с данными о долях, траншах, актах и шагах
 * @returns StepAction или null если нет действия
 */
export const getTrancheGroupAction = (params: GetTrancheGroupActionParams): StepAction | null => {
  const { shares, tranches, acts, steps, currentUserRole } = params;

  // Находим незавершенную долю (в траншевых проектах она всегда одна)
  const activeShare = shares.find(share => share.status !== InvestmentShareStatus.COMPLETED);

  if (!activeShare) {
    // Если все доли завершены - нет действий
    return null;
  }

  // Находим группу траншей, связанную с этой долей (через stepId)
  const relatedStep = steps.find(step => step.id === activeShare.stepId);
  const groupTitle = relatedStep?.title || 'Группа траншей';

  // Получаем транши для этой группы (trancheGroupId транша = stepId доли)
  const groupTranches = tranches.filter(tranche => tranche.trancheGroupId === activeShare.stepId);

  // Контекст для передачи в ActionComponent
  const context: TrancheGroupActionContext = {
    share: activeShare,
    step: relatedStep,
    tranches: groupTranches,
    acts: acts.filter(act => groupTranches.some(t => t.id === act.trancheId))
  };

  // Определяем действие по статусу доли
  switch (activeShare.status) {
    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN:
      return getAdminSignatureAction(activeShare, groupTitle, currentUserRole, context);

    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER:
      return getCustomerSignatureAction(activeShare, groupTitle, currentUserRole, context);

    case InvestmentShareStatus.AWAITING_MONEY:
      return getMoneyCollectionAction(
        activeShare,
        groupTranches,
        groupTitle,
        currentUserRole,
        context
      );

    case InvestmentShareStatus.IN_PROGRESS:
      return getInProgressAction(
        activeShare,
        groupTranches,
        acts,
        groupTitle,
        currentUserRole,
        context
      );

    default:
      return null;
  }
};

/**
 * Действие при ожидании подписи админа
 */
const getAdminSignatureAction = (
  share: InvestmentShareViewPreview,
  groupTitle: string,
  currentUserRole: UserRole,
  context: TrancheGroupActionContext
): StepAction | null => {
  if (currentUserRole === USER_ROLE.ADMIN && share.document?.fileId) {
    return {
      type: ActionType.SIGN_DOCUMENT,
      title: 'Подписать документ группы',
      description: `Требуется ваша подпись для документа "${groupTitle}"`,
      payload: {
        documentId: share.document.fileId,
        shareId: share.id,
        groupTitle
      },
      context,
      ActionComponent: DocumentSignerAction
    };
  }
  return null;
};

/**
 * Действие при ожидании подписи покупателя
 */
const getCustomerSignatureAction = (
  share: InvestmentShareViewPreview,
  groupTitle: string,
  currentUserRole: UserRole,
  context: TrancheGroupActionContext
): StepAction | null => {
  if (currentUserRole === USER_ROLE.BUYER && share.document?.fileId) {
    return {
      type: ActionType.SIGN_DOCUMENT,
      title: 'Подписать главный документ группы',
      description: `Требуется ваша подпись для "${groupTitle}"`,
      payload: {
        documentId: share.document.fileId,
        shareId: share.id,
        groupTitle
      },
      context,
      ActionComponent: DocumentSignerAction
    };
  }
  return null;
};

/**
 * Действие при сборе средств
 */
const getMoneyCollectionAction = (
  share: InvestmentShareViewPreview,
  groupTranches: TrancheResponse[],
  groupTitle: string,
  currentUserRole: UserRole,
  context: TrancheGroupActionContext
): StepAction | null => {
  // Ищем активный транш для оплаты
  const activeTranche = groupTranches.find(t => t.status === TrancheStatus.MONEY_COLLECTION);

  if (!activeTranche) {
    return null;
  }

  if (currentUserRole === USER_ROLE.BUYER) {
    return {
      type: ActionType.SEND_MONEY,
      title: `Оплата транша "${activeTranche.title}"`,
      description: `Требуется выполнить денежный перевод для транша в "${groupTitle}"`,
      payload: {
        shareId: share.id,
        trancheId: activeTranche.id,
        trancheTitle: activeTranche.title,
        groupTitle
      },
      context,
      ActionComponent: MoneyTransferAction
    };
  } else {
    return {
      type: ActionType.CONFIRM_MONEY,
      title: `Подтвердить оплату транша "${activeTranche.title}"`,
      description: 'Проверьте и подтвердите получение средств',
      payload: {
        shareId: share.id,
        trancheId: activeTranche.id,
        trancheTitle: activeTranche.title,
        groupTitle
      },
      context,
      ActionComponent: MoneyTransferAction
    };
  }
};

/**
 * Действие в процессе выполнения (строительство/подписание актов)
 */
const getInProgressAction = (
  share: InvestmentShareViewPreview,
  groupTranches: TrancheResponse[],
  acts: ActViewPreview[],
  groupTitle: string,
  currentUserRole: UserRole,
  context: TrancheGroupActionContext
): StepAction | null => {
  for (const tranche of groupTranches) {
    // Строительство в процессе - показываем управление для админа
    if (tranche.status === TrancheStatus.BUILDING_IN_PROGRESS) {
      if (currentUserRole === USER_ROLE.ADMIN) {
        return {
          type: ActionType.MANAGE_BUILDING,
          title: `Завершить строительство "${tranche.title}"`,
          description: 'Этап строительства в процессе. Нажмите кнопку для завершения этапа.',
          payload: {
            shareId: share.id,
            trancheId: tranche.id,
            trancheTitle: tranche.title,
            groupTitle
          },
          context
        };
      }
      // Для покупателя - нет действия при строительстве
      return null;
    }

    // Ожидание подписания акта приема-передачи
    if (tranche.status === TrancheStatus.AWAITING_ACCEPTANCE) {
      const act = acts.find(a => a.trancheId === tranche.id);
      const actDocumentId = act?.document?.fileId;

      return {
        type: ActionType.SIGN_ACT,
        title: `Подписать акт приема-передачи "${tranche.title}"`,
        description:
          currentUserRole === USER_ROLE.ADMIN
            ? `Требуется подписание акта для транша в "${groupTitle}"`
            : `Требуется ваша подпись на акте для транша в "${groupTitle}"`,
        payload: {
          documentId: actDocumentId,
          shareId: share.id,
          trancheId: tranche.id,
          trancheTitle: tranche.title,
          groupTitle
        },
        context,
        ActionComponent: DocumentSignerAction
      };
    }

    // Сбор средств по следующему траншу
    if (tranche.status === TrancheStatus.MONEY_COLLECTION) {
      if (currentUserRole === USER_ROLE.BUYER) {
        return {
          type: ActionType.SEND_MONEY,
          title: `Оплата транша "${tranche.title}"`,
          description: `Требуется выполнить денежный перевод для следующего транша в "${groupTitle}"`,
          payload: {
            shareId: share.id,
            trancheId: tranche.id,
            trancheTitle: tranche.title,
            groupTitle
          },
          context,
          ActionComponent: MoneyTransferAction
        };
      } else {
        return {
          type: ActionType.CONFIRM_MONEY,
          title: `Подтвердить оплату транша "${tranche.title}"`,
          description: 'Проверьте и подтвердите получение средств',
          payload: {
            shareId: share.id,
            trancheId: tranche.id,
            trancheTitle: tranche.title,
            groupTitle
          },
          context,
          ActionComponent: MoneyTransferAction
        };
      }
    }
  }

  return null;
};
