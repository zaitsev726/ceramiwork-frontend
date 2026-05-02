/**
 * LandPlotAdminCard - Карточка LAND_PLOT для режима редактирования
 */

import { FC } from 'react';
import { AdminCardProps } from '../../../core/StepRegistry';
import { LandPlotStep } from '../types';
import { StepCard } from '../../../shared/StepCard';

/**
 * Карточка этапа LAND_PLOT для администратора
 *
 * В режиме редактирования показывает:
 * - Основную информацию об этапе
 * - Возможность редактирования
 * - Шаблоны документов
 */
export const LandPlotAdminCard: FC<AdminCardProps<LandPlotStep>> = ({
  step,
  projectId,
  onUpdate
}) => {
  // В режиме администратора используем общую StepCard
  // с возможностью редактирования
  return (
    <StepCard
      step={step}
      mode='edit'
      onEdit={stepId => onUpdate?.()}
      onDelete={stepId => onUpdate?.()}
    />
  );
};
