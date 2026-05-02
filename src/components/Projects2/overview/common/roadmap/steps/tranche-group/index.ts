/**
 * TRANCHE_GROUP Step Module
 *
 * Модуль для этапов типа "Группа траншей" с поэтапным финансированием.
 * Включает управление траншами, оплату, строительство и подписание актов.
 */

import { ProjectStepType } from '@/clients/projects/steps';
import { registerStepModule, StepModule } from '../../core/StepRegistry';
import { TRANCHE_GROUP_ACTION_PRIORITY, TRANCHE_GROUP_META } from './constants';
import { getTrancheGroupAction } from './actions';
import {
  TrancheGroupAdminCard,
  TrancheGroupParticipantCard,
  TrancheGroupViewerCard
} from './components';

// Types re-export
export * from './types';
export * from './constants';
export * from './actions';

/**
 * Модуль траншевых групп
 */
export const TrancheGroupStepModule: StepModule = {
  type: ProjectStepType.TRANCHE_GROUP,
  meta: TRANCHE_GROUP_META,
  actionPriority: TRANCHE_GROUP_ACTION_PRIORITY,

  // getAction будет реализован через контекст, который нужно передать
  // В tranche-group сложная логика с транчами, актами, долями
  getAction: () => null, // Заглушка - используется getTrancheGroupAction напрямую

  components: {
    Admin: TrancheGroupAdminCard as any,
    Participant: TrancheGroupParticipantCard as any,
    Viewer: TrancheGroupViewerCard as any
  }
};

// Регистрация модуля в реестре
registerStepModule(TrancheGroupStepModule);

// Экспорт функции getAction для использования напрямую
export { getTrancheGroupAction } from './actions';
