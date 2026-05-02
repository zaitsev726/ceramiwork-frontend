/**
 * FUNDRAISING Step Module
 *
 * Модуль для этапов типа "Долевой сбор средств".
 * Включает управление долями, подписание договоров и оплату.
 */

import { ProjectStepType } from '@/clients/projects/steps';
import { registerStepModule, StepModule } from '../../core/StepRegistry';
import { FUNDRAISING_ACTION_PRIORITY, FUNDRAISING_META } from './constants';
import { getFundraisingAction } from './actions';
import {
  FundraisingAdminCard,
  FundraisingParticipantCard,
  FundraisingViewerCard
} from './components';

// Types re-export
export * from './types';
export * from './constants';
export * from './actions';

/**
 * Модуль долевого сбора
 */
export const FundraisingStepModule: StepModule = {
  type: ProjectStepType.FUNDRAISING,
  meta: FUNDRAISING_META,
  actionPriority: FUNDRAISING_ACTION_PRIORITY,

  // getAction заглушка - используется getFundraisingAction напрямую
  // так как требуется контекст с долями
  getAction: () => null,

  components: {
    Admin: FundraisingAdminCard as any,
    Participant: FundraisingParticipantCard as any,
    Viewer: FundraisingViewerCard as any
  }
};

// Регистрация модуля в реестре
registerStepModule(FundraisingStepModule);

// Экспорт функции getAction для использования напрямую
export { getFundraisingAction } from './actions';
