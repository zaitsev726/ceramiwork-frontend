/**
 * LAND_PLOT Step Module
 *
 * Модуль для этапа покупки земельного участка с ручным подписанием
 */

import { ProjectStepType } from '@/clients/projects/steps';
import { registerStepModule, StepModule } from '../../core/StepRegistry';
import { getLandPlotAction } from './actions';
import { LandPlotAdminCard, LandPlotParticipantCard, LandPlotViewerCard } from './components';
import { LAND_PLOT_ACTION_PRIORITY, LAND_PLOT_META } from './constants';
import { LandPlotShare, LandPlotStep } from './types';

/**
 * Модуль типа этапа LAND_PLOT
 */
export const LandPlotStepModule: StepModule<LandPlotStep, LandPlotShare> = {
  type: ProjectStepType.LAND_PLOT,
  meta: LAND_PLOT_META,
  actionPriority: LAND_PLOT_ACTION_PRIORITY,
  getAction: getLandPlotAction,
  components: {
    Admin: LandPlotAdminCard,
    Participant: LandPlotParticipantCard,
    Viewer: LandPlotViewerCard
  }
};

// Регистрация модуля в реестре
registerStepModule(LandPlotStepModule);

// Экспорты
export * from './types';
export * from './constants';
export * from './actions';
export * from './components';
