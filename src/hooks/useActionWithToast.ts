import { useCallback } from 'react';
import { toast } from 'sonner';
import { SerializedError } from '@reduxjs/toolkit';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

/**
 * Опции для хука useActionWithToast
 */
interface UseActionWithToastOptions {
  /**
   * Сообщение при успешном выполнении
   */
  successMessage?: string;

  /**
   * Сообщение при ошибке (если не указано, будет извлечено из ошибки)
   */
  errorMessage?: string;

  /**
   * Показывать ли уведомление при успехе
   * @default true
   */
  showSuccessToast?: boolean;

  /**
   * Показывать ли уведомление при ошибке
   * @default true
   */
  showErrorToast?: boolean;

  /**
   * Callback, который будет вызван после успешного выполнения
   */
  onSuccess?: () => void;

  /**
   * Callback, который будет вызван после ошибки
   */
  onError?: (error: FetchBaseQueryError | SerializedError) => void;
}

/**
 * Результат хука useActionWithToast
 */
interface UseActionWithToastResult<TArgs, TResult> {
  /**
   * Функция для выполнения действия с обработкой уведомлений
   */
  execute: (args: TArgs) => Promise<TResult>;

  /**
   * Флаг загрузки из RTK Query
   */
  isLoading: boolean;

  /**
   * Ошибка из RTK Query
   */
  error?: FetchBaseQueryError | SerializedError;

  /**
   * Функция сброса состояния ошибки
   */
  reset: () => void;
}

/**
 * Извлекает читаемое сообщение об ошибке из RTK Query error
 */
const extractErrorMessage = (error: FetchBaseQueryError | SerializedError): string => {
  // FetchBaseQueryError
  if ('status' in error) {
    if (error.status === 'FETCH_ERROR') {
      return 'Ошибка сети. Проверьте подключение к интернету.';
    }
    if (error.status === 'PARSING_ERROR') {
      return 'Ошибка обработки данных от сервера.';
    }
    if (error.status === 'TIMEOUT_ERROR') {
      return 'Превышено время ожидания ответа от сервера.';
    }

    // Проверяем наличие сообщения в data
    if (error.data && typeof error.data === 'object') {
      const data = error.data as any;
      if (data.message) return data.message;
      if (data.error) return data.error;
      if (data.title) return data.title;
    }

    // HTTP статус коды
    if (typeof error.status === 'number') {
      switch (error.status) {
        case 400:
          return 'Некорректные данные запроса.';
        case 401:
          return 'Необходима авторизация.';
        case 403:
          return 'Доступ запрещен.';
        case 404:
          return 'Ресурс не найден.';
        case 409:
          return 'Конфликт данных.';
        case 422:
          return 'Ошибка валидации данных.';
        case 500:
          return 'Внутренняя ошибка сервера.';
        case 503:
          return 'Сервис временно недоступен.';
        default:
          return `Ошибка сервера (код ${error.status}).`;
      }
    }
  }

  // SerializedError
  if ('message' in error && error.message) {
    return error.message;
  }

  return 'Произошла неизвестная ошибка.';
};

/**
 * Универсальный хук для выполнения действий (мутаций RTK Query) с автоматическими уведомлениями
 *
 * @example
 * ```tsx
 * const [updateProject] = useUpdateProjectMutation();
 * const action = useActionWithToast(updateProject, {
 *   successMessage: 'Проект успешно обновлен',
 *   errorMessage: 'Не удалось обновить проект'
 * });
 *
 * // В обработчике формы
 * const handleSubmit = async (data) => {
 *   await action.execute({ projectId, body: data });
 * };
 * ```
 */
export function useActionWithToast<TArgs = void, TResult = unknown>(
  mutationTrigger: (args: TArgs) => {
    unwrap: () => Promise<TResult>;
  },
  mutationState: {
    isLoading: boolean;
    error?: FetchBaseQueryError | SerializedError;
    reset: () => void;
  },
  options: UseActionWithToastOptions = {}
): UseActionWithToastResult<TArgs, TResult> {
  const {
    successMessage = 'Операция выполнена успешно',
    errorMessage,
    showSuccessToast = true,
    showErrorToast = true,
    onSuccess,
    onError
  } = options;

  const execute = useCallback(
    async (args: TArgs): Promise<TResult> => {
      try {
        const result = await mutationTrigger(args).unwrap();

        // Показываем уведомление об успехе
        if (showSuccessToast) {
          toast.success(successMessage);
        }

        // Вызываем callback успеха
        onSuccess?.();

        return result;
      } catch (error) {
        const err = error as FetchBaseQueryError | SerializedError;

        // Показываем уведомление об ошибке
        if (showErrorToast) {
          const message = errorMessage || extractErrorMessage(err);
          toast.error(message);
        }

        // Вызываем callback ошибки
        onError?.(err);

        throw error;
      }
    },
    [
      mutationTrigger,
      successMessage,
      errorMessage,
      showSuccessToast,
      showErrorToast,
      onSuccess,
      onError
    ]
  );

  return {
    execute,
    isLoading: mutationState.isLoading,
    error: mutationState.error,
    reset: mutationState.reset
  };
}
