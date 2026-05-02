import { useMemo } from 'react';
import { skipToken } from '@reduxjs/toolkit/query';
import { QueryResult } from '../../clients/common/QueryResult';

export interface WrappedQueryResult<T> extends QueryResult<T> {
  filter<T>(
    this: WrappedQueryResult<T[]>,
    predicate: (item: T) => boolean
  ): WrappedQueryResult<T[]>;

  map<T, TNewData>(
    this: WrappedQueryResult<T[]>,
    mapper: (data: T, index: number, array: T[]) => TNewData
  ): WrappedQueryResult<TNewData[]>;

  flatMap<T, TNewData>(
    this: WrappedQueryResult<T>,
    mapper: (data: T) => TNewData
  ): WrappedQueryResult<TNewData>;

  chain<TNewData>(nextQueryFn: (data: T) => QueryResult<TNewData>): WrappedQueryResult<TNewData>;

  combine<TNewData>(otherQuery: QueryResult<TNewData>): WrappedQueryResult<[T, TNewData]>;

  combineOptional<TNewData>(
    otherQuery: QueryResult<TNewData>
  ): WrappedQueryResult<[T, TNewData | null]>;
}

// Базовая функция для создания нового RTKQueryResult
function createRTKQueryResult<TData>(
  original: QueryResult<any>,
  newData?: TData
): WrappedQueryResult<TData> {
  return {
    ...original,
    data: newData,
    filter: filterMethod,
    map: mapMethod,
    flatMap: flatMapMethod,
    chain: chainMethod,
    combine: combineMethod,
    combineOptional: combineOptionalMethod
  };
}

// Реализация метода filter
function filterMethod<T>(
  this: WrappedQueryResult<T[]>,
  predicate: (item: T) => boolean
): WrappedQueryResult<T[]> {
  const filteredData = this.data && this.isSuccess ? this.data.filter(predicate) : this.data;

  return createRTKQueryResult(this, filteredData);
}

// Реализация метода map
function mapMethod<TData, TNewData>(
  this: WrappedQueryResult<TData[]>,
  mapper: (data: TData, index: number, array: TData[]) => TNewData
): WrappedQueryResult<TNewData[]> {
  const mappedData =
    this.data && this.isSuccess
      ? this.data.map((item, idx, arr) => mapper(item, idx, arr))
      : undefined;

  return createRTKQueryResult(this, mappedData);
}

function flatMapMethod<TData, TNewData>(
  this: WrappedQueryResult<TData>,
  mapper: (data: TData) => TNewData
): WrappedQueryResult<TNewData> {
  const mappedData = this.data && this.isSuccess ? mapper(this.data) : undefined;

  return createRTKQueryResult(this, mappedData);
}

function chainMethod<TData, TNewData>(
  this: WrappedQueryResult<TData>,
  nextQueryFn: (data: TData) => QueryResult<TNewData>
): WrappedQueryResult<TNewData> {
  // Если текущий запрос еще не завершился успешно, возвращаем состояние ожидания
  if (!this.isSuccess || !this.data) {
    return {
      ...this,
      data: undefined,
      currentData: undefined,
      filter: filterMethod,
      map: mapMethod,
      flatMap: flatMapMethod,
      chain: chainMethod,
      combine: combineMethod,
      combineOptional: combineOptionalMethod
    } as WrappedQueryResult<TNewData>;
  }

  // Выполняем следующий запрос с данными из первого
  const nextQuery = nextQueryFn(this.data);

  // Комбинируем состояния двух запросов
  return {
    ...nextQuery,
    // Если следующий запрос загружается, показываем это
    isLoading: this.isLoading || nextQuery.isLoading,
    isFetching: this.isFetching || nextQuery.isFetching,
    // Успех только если оба запроса успешны
    isSuccess: this.isSuccess && nextQuery.isSuccess,
    // Ошибка если есть ошибка в любом из запросов
    isError: this.isError || nextQuery.isError,
    error: this.error || nextQuery.error,
    // Методы для цепочки
    filter: filterMethod,
    map: mapMethod,
    flatMap: flatMapMethod,
    chain: chainMethod,
    combine: combineMethod,
    combineOptional: combineOptionalMethod
  };
}

// Реализация метода combine
function combineMethod<TData, TOtherData>(
  this: WrappedQueryResult<TData>,
  otherQuery: QueryResult<TOtherData>
): WrappedQueryResult<[TData, TOtherData]> {
  // Данные доступны только когда оба запроса успешны
  const combinedData =
    this.isSuccess && otherQuery.isSuccess && this.data && otherQuery.data
      ? ([this.data, otherQuery.data] as [TData, TOtherData])
      : undefined;

  // Комбинирование состояний
  return {
    data: combinedData,

    // Загрузка если любой из запросов загружается
    isLoading: this.isLoading || otherQuery.isLoading,
    isFetching: this.isFetching || otherQuery.isFetching,

    // Успех только если оба запроса успешны
    isSuccess: this.isSuccess && otherQuery.isSuccess,

    // Ошибка если есть ошибка в любом из запросов
    isError: this.isError || otherQuery.isError,

    // Приоритет ошибок: сначала this, потом otherQuery
    error: this.error || otherQuery.error,

    // Refetch вызывает оба запроса
    refetch: () => {
      this.refetch();
      otherQuery.refetch();
    },

    // Методы для цепочки
    filter: filterMethod,
    map: mapMethod,
    flatMap: flatMapMethod,
    chain: chainMethod,
    combine: combineMethod,
    combineOptional: combineOptionalMethod
  };
}

// Реализация метода combineOptional
function combineOptionalMethod<TData, TOtherData>(
  this: WrappedQueryResult<TData>,
  otherQuery: QueryResult<TOtherData>
): WrappedQueryResult<[TData, TOtherData | null]> {
  // Данные доступны только когда основной запрос успешен, а второй завершен
  const combinedData =
    this.isSuccess && (otherQuery.isSuccess || otherQuery.isError) && this.data
      ? ([this.data, otherQuery.data || null] as [TData, TOtherData | null])
      : undefined;

  // Комбинирование состояний
  return {
    data: combinedData,

    // Загрузка если любой из запросов загружается
    isLoading: this.isLoading || otherQuery.isLoading,
    isFetching: this.isFetching || otherQuery.isFetching,

    // Успех если первый запрос успешен, а второй завершен
    isSuccess: this.isSuccess && (otherQuery.isSuccess || otherQuery.isError),

    // Ошибка если есть ошибка в первом запросе, а второй завершен
    isError: this.isError && (otherQuery.isSuccess || otherQuery.isError),

    error: this.error,

    // Refetch вызывает оба запроса
    refetch: () => {
      this.refetch();
      otherQuery.refetch();
    },

    // Методы для цепочки
    filter: filterMethod,
    map: mapMethod,
    flatMap: flatMapMethod,
    chain: chainMethod,
    combine: combineMethod,
    combineOptional: combineOptionalMethod
  };
}

// Хук для автоматической обёртки RTK Query результата
export function useWrappedRTKQuery<TData>(
  queryResult: QueryResult<TData>
): WrappedQueryResult<TData> {
  return useMemo(() => wrapRTKQueryResult<TData>(queryResult), [queryResult]);
}

// Функция для обёртывания стандартного RTK Query результата
export function wrapRTKQueryResult<TData>(
  queryResult: QueryResult<TData>
): WrappedQueryResult<TData> {
  return {
    ...queryResult,
    filter: filterMethod,
    map: mapMethod,
    flatMap: flatMapMethod,
    chain: chainMethod,
    combine: combineMethod,
    combineOptional: combineOptionalMethod
  };
}

export function useChainedQuery<TData, TNewData>(
  baseQuery: QueryResult<TData>,
  nextQueryHook: (arg: typeof skipToken | TData) => QueryResult<TNewData>
): WrappedQueryResult<TNewData> {
  // Проверяем условия для выполнения второго запроса
  const shouldExecute = baseQuery.isSuccess && baseQuery.data != null;

  // Всегда вызываем хук, но с skipToken пока не готов базовый запрос
  const nextQuery = nextQueryHook(baseQuery.data ?? skipToken);

  return useMemo(() => {
    const result: WrappedQueryResult<TNewData> = {
      ...nextQuery,
      isLoading: baseQuery.isLoading || (shouldExecute && nextQuery.isLoading),
      isFetching: baseQuery.isFetching || (shouldExecute && nextQuery.isFetching),
      isSuccess: baseQuery.isSuccess && (shouldExecute ? nextQuery.isSuccess : false),
      isError: baseQuery.isError || (shouldExecute && nextQuery.isError),
      error: baseQuery.error || (shouldExecute && nextQuery.error),
      refetch: () => {
        baseQuery.refetch();
        if (shouldExecute) {
          nextQuery.refetch();
        }
      },
      filter: filterMethod,
      map: mapMethod,
      flatMap: flatMapMethod,
      chain: chainMethod,
      combine: combineMethod,
      combineOptional: combineOptionalMethod
    };

    return result;
  }, [baseQuery, nextQuery, shouldExecute]);
}
