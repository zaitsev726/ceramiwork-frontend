import { ComponentProps, FC, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

/**
 * Пропсы для ActionButton
 */
export interface ActionButtonProps extends Omit<ComponentProps<typeof Button>, 'children'> {
  /**
   * Флаг загрузки (обычно из RTK Query isLoading)
   */
  isLoading?: boolean;

  /**
   * Текст кнопки в обычном состоянии
   */
  children: ReactNode;

  /**
   * Текст кнопки во время загрузки
   * @default 'Загрузка...'
   */
  loadingText?: string;

  /**
   * Иконка для отображения слева от текста
   */
  icon?: ReactNode;

  /**
   * Показывать ли иконку загрузки
   * @default true
   */
  showLoadingIcon?: boolean;
}

/**
 * Премиальная кнопка действия с встроенной логикой загрузки и премиальным дизайном
 *
 * Автоматически:
 * - Показывает индикатор загрузки
 * - Блокирует повторные клики во время загрузки
 * - Меняет текст во время загрузки
 * - Применяет премиальные стили и анимации
 *
 * @example
 * ```tsx
 * <ActionButton
 *   isLoading={isLoading}
 *   onClick={handleSave}
 *   loadingText="Сохранение..."
 *   icon={<Save className="h-4 w-4" />}
 * >
 *   Сохранить
 * </ActionButton>
 * ```
 */
export const ActionButton: FC<ActionButtonProps> = ({
  isLoading = false,
  children,
  loadingText = 'Загрузка...',
  icon,
  showLoadingIcon = true,
  disabled,
  className = '',
  ...props
}) => {
  const isDisabled = disabled || isLoading;

  return (
    <Button
      {...props}
      disabled={isDisabled}
      className={`
        transition-all duration-300
        hover:shadow-lg
        active:scale-[0.98]
        ${className}
      `.trim()}>
      {isLoading ? (
        <>
          {showLoadingIcon && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
          {loadingText}
        </>
      ) : (
        <>
          {icon && <span className='mr-2'>{icon}</span>}
          {children}
        </>
      )}
    </Button>
  );
};
