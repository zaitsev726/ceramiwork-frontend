/**
 * Constants for LAND_PLOT step module
 */

import { StepMeta } from '../../core/types';

/**
 * Метаданные типа этапа LAND_PLOT
 */
export const LAND_PLOT_META: StepMeta = {
  icon: '🏞️',
  label: 'Покупка земли',
  description: 'Покупка земельного участка с ручным подписанием во внешней ЭДО'
};

/**
 * Приоритет действий LAND_PLOT (высший, т.к. требует внешнего взаимодействия)
 */
export const LAND_PLOT_ACTION_PRIORITY = 100;

/**
 * Системы ЭДО для разных типов участников
 */
export const EDO_SYSTEMS = {
  INDIVIDUAL: 'Sign (Госуслуги Подпись)',
  LEGAL: 'Diadoc'
} as const;

/**
 * Инструкции для пользователей
 */
export const INSTRUCTIONS = {
  ADMIN_CONFIRM_COUNTERPARTY:
    'Передайте документ в компанию-продавец для подписания во внешней системе ЭДО. ' +
    'После получения подтверждения о подписании нажмите кнопку подтверждения.',

  BUYER_CONFIRM_INDIVIDUAL:
    'Документ ожидает вашей подписи в системе Sign (Госуслуги Подпись). ' +
    'Перейдите в Sign, подпишите документ и вернитесь для подтверждения.',

  BUYER_CONFIRM_LEGAL:
    'Документ ожидает вашей подписи в системе Diadoc. ' +
    'Перейдите в Diadoc, подпишите документ и вернитесь для подтверждения.'
} as const;

/**
 * Получить инструкцию для покупателя на основе типа участника
 */
export const getBuyerInstruction = (participationType?: string): string => {
  return participationType === 'INDIVIDUAL'
    ? INSTRUCTIONS.BUYER_CONFIRM_INDIVIDUAL
    : INSTRUCTIONS.BUYER_CONFIRM_LEGAL;
};

/**
 * Получить систему ЭДО для типа участника
 */
export const getEdoSystem = (participationType?: string): string => {
  return participationType === 'INDIVIDUAL' ? EDO_SYSTEMS.INDIVIDUAL : EDO_SYSTEMS.LEGAL;
};
