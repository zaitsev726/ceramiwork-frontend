/**
 * Core types for Roadmap module
 * Единый источник истины для типов дорожной карты
 */

import { FC } from 'react';
import { ProjectStepType } from '@/clients/projects/steps';
import { InvestmentShareStatus } from '@/clients/projects/shares';

// ============================================================================
// User Roles
// ============================================================================

export type UserRole = 'ADMIN' | 'BUYER';

/**
 * Константы для UserRole (для сравнения в runtime)
 */
export const USER_ROLE = {
  ADMIN: 'ADMIN' as UserRole,
  BUYER: 'BUYER' as UserRole
} as const;

// ============================================================================
// Action Types
// ============================================================================

/**
 * Типы действий в дорожной карте
 */
export enum ActionType {
  /** Подписать документ через интегрированное ЭДО */
  SIGN_DOCUMENT = 'SIGN_DOCUMENT',

  /** Подтвердить подпись (ручной режим, LAND_PLOT) */
  CONFIRM_SIGNATURE = 'CONFIRM_SIGNATURE',

  /** Отправить денежный перевод */
  SEND_MONEY = 'SEND_MONEY',

  /** Подтвердить получение денег */
  CONFIRM_MONEY = 'CONFIRM_MONEY',

  /** Управление строительством (завершить этап) */
  MANAGE_BUILDING = 'MANAGE_BUILDING',

  /** Подписать акт приёма-передачи */
  SIGN_ACT = 'SIGN_ACT'
}

// ============================================================================
// Step Action Interface
// ============================================================================

/**
 * Payload для выполнения действия
 */
export interface ActionPayload {
  stepId?: string;
  stepTitle?: string;
  shareId?: string;
  documentId?: string;
  trancheId?: string;
  trancheTitle?: string;
  groupTitle?: string;
  /** Дополнительные данные, специфичные для конкретного модуля */
  [key: string]: unknown;
}

/**
 * Props для компонента выполнения действия
 */
export interface ActionComponentProps {
  payload: ActionPayload;
  userRole: UserRole;
  onComplete?: () => void;
}

/**
 * Единый интерфейс действия в дорожной карте
 */
export interface StepAction {
  /** Тип действия */
  type: ActionType;

  /** Приоритет для сортировки (больше = выше приоритет) - опционально, используется при сортировке нескольких действий */
  priority?: number;

  /** Кто должен выполнить действие - опционально */
  actor?: UserRole;

  /** Заголовок действия для UI */
  title: string;

  /** Описание действия */
  description: string;

  /** Инструкция для пользователя (опционально) */
  instruction?: string;

  /** Данные для выполнения действия */
  payload: ActionPayload;

  /** Компонент для выполнения действия - опционально */
  ActionComponent?: FC<ActionComponentProps>;

  /** Дополнительный контекст из модуля */
  context?: unknown;
}

// ============================================================================
// Step Module Metadata
// ============================================================================

/**
 * Метаданные типа этапа
 */
export interface StepMeta {
  /** Иконка (emoji или Lucide icon name) */
  icon: string;

  /** Человекочитаемое название */
  label: string;

  /** Описание типа этапа */
  description: string;
}

// ============================================================================
// View Mode
// ============================================================================

/**
 * Режим отображения дорожной карты
 */
export type ViewMode = 'ADMIN' | 'PARTICIPANT' | 'VIEWER';

// ============================================================================
// Re-exports from API clients
// ============================================================================

export { ProjectStepType, InvestmentShareStatus };
