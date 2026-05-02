/**
 * Core constants for Roadmap module
 * Единый источник истины для констант дорожной карты
 */

import { ProjectStepType } from '@/clients/projects/steps';
import { StepMeta } from './types';

// ============================================================================
// Project Types
// ============================================================================

export const PROJECT_TYPES = {
  FUNDRAISING: 'FUNDRAISING',
  TRANCHE_GROUP: 'TRANCHE_GROUP',
  LAND_PLOT: 'LAND_PLOT'
} as const;

// ============================================================================
// Roadmap Modes
// ============================================================================

export const ROADMAP_MODES = {
  ADMIN_EDIT: 'ADMIN_EDIT',
  PARTICIPANT_VIEW: 'PARTICIPANT_VIEW',
  PUBLIC_VIEW: 'PUBLIC_VIEW'
} as const;

// ============================================================================
// Step Statuses
// ============================================================================

export const STEP_STATUSES = {
  NEW: 'NEW',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED'
} as const;

// ============================================================================
// Tranche Statuses
// ============================================================================

export const TRANCHE_STATUSES = {
  NEW: 'NEW',
  MONEY_COLLECTION: 'MONEY_COLLECTION',
  BUILDING_IN_PROGRESS: 'BUILDING_IN_PROGRESS',
  BUILDING_COMPLETED: 'BUILDING_COMPLETED',
  TRANCHE_AWAITS_SIGNING_ACT_BY_ADMIN: 'TRANCHE_AWAITS_SIGNING_ACT_BY_ADMIN',
  COMPLETED: 'COMPLETED'
} as const;

// ============================================================================
// Money Transfer Statuses
// ============================================================================

export const MONEY_TRANSFER_STATUSES = {
  NEW: 'NEW',
  MONEY_WAS_SENT: 'MONEY_WAS_SENT',
  MONEY_WAS_RECEIVED: 'MONEY_WAS_RECEIVED'
} as const;

// ============================================================================
// Document Types
// ============================================================================

export const DOCUMENT_TYPES = {
  MAIN_DOCUMENT: 'MAIN_DOCUMENT',
  ACT_DOCUMENT: 'ACT_DOCUMENT'
} as const;

// ============================================================================
// Participation Types
// ============================================================================

export const PARTICIPATION_TYPES = {
  INDIVIDUAL: 'INDIVIDUAL',
  LEGAL: 'LEGAL'
} as const;

// ============================================================================
// Land Plot Statuses
// ============================================================================

export const LAND_PLOT_STATUSES = {
  NEW: 'NEW',
  IN_PROGRESS: 'IN_PROGRESS',
  AWAITING_MONEY: 'AWAITING_MONEY',
  COMPLETED: 'COMPLETED'
} as const;

// ============================================================================
// Investment Share Statuses
// ============================================================================

export const INVESTMENT_SHARE_STATUSES = {
  NEW: 'NEW',
  WAITING_FOR_SIGNATURE_BY_ADMIN: 'WAITING_FOR_SIGNATURE_BY_ADMIN',
  WAITING_FOR_SIGNATURE_BY_CUSTOMER: 'WAITING_FOR_SIGNATURE_BY_CUSTOMER',
  AWAITING_MONEY: 'AWAITING_MONEY',
  MONEY_WAS_SENT: 'MONEY_WAS_SENT',
  MONEY_WAS_RECEIVED: 'MONEY_WAS_RECEIVED',
  COMPLETED: 'COMPLETED'
} as const;

// ============================================================================
// EDO Systems
// ============================================================================

export const EDO_SYSTEMS = {
  INDIVIDUAL: 'Sign',
  LEGAL: 'Diadoc'
} as const;

// ============================================================================
// Step Type Metadata
// ============================================================================

/**
 * Метаданные для каждого типа этапа
 */
export const STEP_TYPE_META: Record<ProjectStepType, StepMeta> = {
  [ProjectStepType.FUNDRAISING]: {
    icon: '💰',
    label: 'Сбор средств',
    description: 'Этап сбора инвестиций'
  },
  [ProjectStepType.TRANCHE_GROUP]: {
    icon: '🏗️',
    label: 'Траншевая группа',
    description: 'Группа траншей с поэтапным финансированием'
  },
  [ProjectStepType.LAND_PLOT]: {
    icon: '🏞️',
    label: 'Покупка земли',
    description: 'Покупка земельного участка с ручным подписанием'
  }
};

// ============================================================================
// Priority by Step Type
// ============================================================================

/**
 * Приоритет типов этапов для определения быстрых действий
 * (больше значение = выше приоритет)
 */
export const STEP_TYPE_PRIORITY: Record<ProjectStepType, number> = {
  [ProjectStepType.LAND_PLOT]: 100,
  [ProjectStepType.TRANCHE_GROUP]: 50,
  [ProjectStepType.FUNDRAISING]: 10
};
