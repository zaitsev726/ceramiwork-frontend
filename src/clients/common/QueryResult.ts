import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { SerializedError } from '@reduxjs/toolkit';

/** Тип результата RTK Query хука */
export interface QueryResult<T> {
  data?: T;
  error?: FetchBaseQueryError | SerializedError | undefined;
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  isFetching: boolean;
  refetch: () => void;
  startedTimeStamp?: number | undefined;
}

export function isFetchBaseQueryError(error: unknown): error is FetchBaseQueryError {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const err = error as Record<string, unknown>;

  // Проверяем наличие обязательного поля status
  if (!('status' in err)) {
    return false;
  }

  const { status } = err;

  // HTTP status code (number)
  if (typeof status === 'number') {
    return 'data' in err;
  }

  // FETCH_ERROR
  if (status === 'FETCH_ERROR') {
    return typeof err.error === 'string' &&
      (!('data' in err) || err.data === undefined);
  }

  // PARSING_ERROR
  if (status === 'PARSING_ERROR') {
    return typeof err.error === 'string' &&
      typeof err.originalStatus === 'number' &&
      typeof err.data === 'string';
  }

  // TIMEOUT_ERROR
  if (status === 'TIMEOUT_ERROR') {
    return typeof err.error === 'string' &&
      (!('data' in err) || err.data === undefined);
  }

  // CUSTOM_ERROR
  if (status === 'CUSTOM_ERROR') {
    return typeof err.error === 'string';
  }

  return false;
}