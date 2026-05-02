import React, { ReactNode } from 'react';
import { Loader } from '../Loader';
import styled from 'styled-components';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { SerializedError } from '@reduxjs/toolkit';
import { isFetchBaseQueryError } from '../../../clients/common/QueryResult';

const ErrorContainer = styled.div`
  padding: 20px;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.secondary};
  border-radius: 8px;
  margin-bottom: 20px;
`;

const ErrorText = styled.p`
  font-size: 16px;
  margin: 0;
`;

const RetryButton = styled.button`
  margin-top: 12px;
  padding: 8px 16px;
  background-color: ${({ theme }) => theme.colors.background};
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.grey_light};
  }
`;

interface QueryHandlerProps<T> {
  isLoading: boolean;
  error?: FetchBaseQueryError | SerializedError | undefined;
  data?: T;
  children: (data: T) => ReactNode;
  loadingComponent?: ReactNode;
  emptyDataComponent?: ReactNode;
  errorComponent?: ReactNode;
  errorComponentByStatus?: [number, () => ReactNode][];
  onRetry?: () => void;
}

export function QueryHandler<T>({
                                  isLoading,
                                  error,
                                  data,
                                  children,
                                  loadingComponent,
                                  emptyDataComponent,
                                  errorComponent,
                                  errorComponentByStatus = [],
                                  onRetry
                                }: QueryHandlerProps<T>) {
  if (isLoading) {
    return loadingComponent ? <>{loadingComponent}</> : <Loader />;
  }

  if (error) {
    return handleError(errorComponent, error, errorComponentByStatus, onRetry);
  }

  if (!data) {
    if (emptyDataComponent) {
      return <>{emptyDataComponent}</>;
    }
    return (
      <ErrorContainer>
        <ErrorText>Данные отсутствуют</ErrorText>
      </ErrorContainer>
    );
  }

  return <>{children(data)}</>;
}

function handleError(
  errorComponent: ReactNode,
  error: FetchBaseQueryError | SerializedError | undefined,
  errorComponentByStatus: [number, () => React.ReactNode][],
  onRetry: (() => void) | undefined
): ReactNode {
  if (errorComponent) {
    return <>{errorComponent}</>;
  }

  if (isFetchBaseQueryError(error)) {
    if (typeof error.status === 'number') {
      const componentByStatusMap = errorComponentByStatus ? new Map(errorComponentByStatus) : null;
      const statusHandler = componentByStatusMap?.get(error.status);
      if (statusHandler) {
        return statusHandler();
      }
    }
  }

  return (
    <ErrorContainer>
      <ErrorText>Произошла ошибка при загрузке данных</ErrorText>
      {onRetry && <RetryButton onClick={onRetry}>Повторить запрос</RetryButton>}
    </ErrorContainer>
  );
}
