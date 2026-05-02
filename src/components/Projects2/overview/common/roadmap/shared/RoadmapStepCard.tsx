/**
 * RoadmapStepCard - Переиспользуемый компонент карточки этапа дорожной карты
 *
 * Обеспечивает единообразный визуальный стиль для всех этапов:
 * - Зеленая акцентная линия слева (border-l-4 border-l-primary)
 * - Градиентный фон заголовка
 * - Иконка этапа и статус Badge
 * - Премиальные тени и transition эффекты
 *
 * Используется в:
 * - LandPlotParticipantCard
 * - FundraisingParticipantCard (через ExpandableCard)
 * - TrancheGroupParticipantCard (через ExpandableCard)
 */

import { FC, ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// =============================================================================
// Типы
// =============================================================================

interface RoadmapStepCardProps {
  /** Заголовок этапа */
  title: string;
  /** Иконка этапа (React компонент, например <Building2 className="h-6 w-6 text-primary" />) */
  icon?: ReactNode;
  /** Подзаголовок/описание (отображается под заголовком) */
  subtitle?: string;
  /** Вариант Badge для статуса */
  statusVariant?:
    | 'default'
    | 'secondary'
    | 'destructive'
    | 'outline'
    | 'warning'
    | 'info'
    | 'success';
  /** Текст статуса */
  statusLabel?: string;
  /** Содержимое карточки */
  children: ReactNode;
  /** Дополнительные классы для Card */
  className?: string;
  /** Дополнительные классы для CardHeader */
  headerClassName?: string;
  /** Дополнительные классы для CardContent */
  contentClassName?: string;
}

// =============================================================================
// Компонент
// =============================================================================

/**
 * Карточка этапа дорожной карты с единообразным стилем
 *
 * @example
 * ```tsx
 * <RoadmapStepCard
 *   title="Покупка земли"
 *   icon={<Building2 className="h-6 w-6 text-primary" />}
 *   subtitle="Описание этапа"
 *   statusVariant="success"
 *   statusLabel="Завершено"
 * >
 *   <div>Контент этапа</div>
 * </RoadmapStepCard>
 * ```
 */
export const RoadmapStepCard: FC<RoadmapStepCardProps> = ({
  title,
  icon,
  subtitle,
  statusVariant,
  statusLabel,
  children,
  className,
  headerClassName,
  contentClassName
}) => {
  return (
    <Card className={cn('shadow-lg', className)}>
      <CardHeader
        className={cn(
          'bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border py-5',
          headerClassName
        )}>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            {icon && <div className='bg-primary/10 rounded-lg p-2'>{icon}</div>}
            <div>
              <CardTitle className='text-xl font-bold text-foreground'>{title}</CardTitle>
              {subtitle && <p className='text-sm text-muted-foreground mt-1'>{subtitle}</p>}
            </div>
          </div>

          {statusLabel && (
            <Badge variant={statusVariant} className='shadow-sm'>
              {statusLabel}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className={cn('space-y-6 pt-6', contentClassName)}>{children}</CardContent>
    </Card>
  );
};

// =============================================================================
// Вариант для ExpandableCard (свернутое состояние)
// =============================================================================

interface RoadmapStepHeaderProps {
  /** Заголовок этапа */
  title: string;
  /** Иконка этапа */
  icon?: ReactNode;
  /** Подзаголовок (например, сумма) */
  subtitle?: string;
  /** Вариант Badge для статуса */
  statusVariant?:
    | 'default'
    | 'secondary'
    | 'destructive'
    | 'outline'
    | 'warning'
    | 'info'
    | 'success';
  /** Текст статуса */
  statusLabel?: string;
  /** Дополнительные классы */
  className?: string;
}

/**
 * Компактный заголовок этапа для использования в ExpandableCard.Collapsed
 *
 * @example
 * ```tsx
 * <ExpandableCard.Collapsed>
 *   <RoadmapStepHeader
 *     title="Транш 1"
 *     icon={<Layers />}
 *     subtitle="5 000 000 ₽"
 *     statusVariant="info"
 *     statusLabel="Строится"
 *   />
 * </ExpandableCard.Collapsed>
 * ```
 */
export const RoadmapStepHeader: FC<RoadmapStepHeaderProps> = ({
  title,
  icon,
  subtitle,
  statusVariant,
  statusLabel,
  className
}) => {
  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      <div className='flex items-center gap-3 flex-1 min-w-0'>
        {icon && <div className='bg-primary/10 rounded-lg p-2 flex-shrink-0'>{icon}</div>}
        <div className='flex-1 min-w-0'>
          <h4 className='font-semibold text-foreground truncate'>{title}</h4>
          {subtitle && <p className='text-sm text-muted-foreground'>{subtitle}</p>}
        </div>
      </div>

      {statusLabel && (
        <Badge variant={statusVariant} className='flex-shrink-0 shadow-sm'>
          {statusLabel}
        </Badge>
      )}
    </div>
  );
};
