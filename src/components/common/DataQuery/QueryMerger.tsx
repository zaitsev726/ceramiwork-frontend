import React, { useMemo } from 'react';

/**
 * Компонент для объединения нескольких RTK Query запросов
 *
 * @param {Object} props
 * @param {Array} props.queries - Массив результатов RTK Query хуков
 * @param {Function} props.children - Функция-рендер, получающая объединенные данные
 * @param {React.Component} [props.LoadingComponent] - Компонент для отображения загрузки
 * @param {React.Component} [props.ErrorComponent] - Компонент для отображения ошибки
 * @param {Function} [props.dataMerger] - Функция для кастомного объединения данных
 * @param {boolean} [props.waitForAll=true] - Ждать загрузки всех запросов или показывать частичные данные
 * @param {boolean} [props.showPartialErrors=false] - Показывать ли ошибки частично загруженных данных
 */
export const QueryMerger = ({
                         queries,
                         children,
                         LoadingComponent = DefaultLoadingComponent,
                         ErrorComponent = DefaultErrorComponent,
                         dataMerger,
                         waitForAll = true,
                         showPartialErrors = false,
                     }) => {
    const mergedState = useMemo(() => {
        if (!queries || queries.length === 0) {
            return {
                isLoading: false,
                isError: true,
                error: new Error('No queries provided'),
                data: null,
                isSuccess: false,
            };
        }

        // Фильтруем инициализированные запросы
        const activeQueries = queries.filter(query => query && !query.isUninitialized);

        if (activeQueries.length === 0) {
            return {
                isLoading: false,
                isError: false,
                error: null,
                data: null,
                isSuccess: false,
                isUninitialized: true,
            };
        }

        // Определяем состояние загрузки
        const isLoading = waitForAll
            ? activeQueries.some(query => query.isLoading)
            : activeQueries.every(query => query.isLoading);

        // Определяем ошибки
        const errorQueries = activeQueries.filter(query => query.isError);
        const hasErrors = errorQueries.length > 0;

        // Если waitForAll=true, любая ошибка блокирует весь результат
        // Если waitForAll=false, показываем ошибку только если все запросы с ошибкой
        const shouldShowError = waitForAll
            ? hasErrors
            : (showPartialErrors ? hasErrors : errorQueries.length === activeQueries.length);

        // Собираем ошибки
        const errors = errorQueries.map(query => query.error);
        const error = errors.length === 1
            ? errors[0]
            : errors.length > 1
                ? { message: 'Multiple errors occurred', errors }
                : null;

        // Определяем успешность
        const successQueries = activeQueries.filter(query => query.isSuccess);
        const isSuccess = waitForAll
            ? successQueries.length === activeQueries.length
            : successQueries.length > 0;

        // Собираем данные
        let data = null;
        if (isSuccess || (!waitForAll && successQueries.length > 0)) {
            if (dataMerger && typeof dataMerger === 'function') {
                // Кастомная функция объединения данных
                data = dataMerger(activeQueries);
            } else {
                // Стандартное объединение - массив данных или объект с индексами
                data = activeQueries.map(query => query.data);
            }
        }

        return {
            isLoading,
            isError: shouldShowError,
            error: shouldShowError ? error : null,
            data,
            isSuccess: isSuccess && !shouldShowError,
            isFetching: activeQueries.some(query => query.isFetching),
            // Дополнительная информация для отладки
            queriesInfo: {
                total: activeQueries.length,
                loading: activeQueries.filter(q => q.isLoading).length,
                success: successQueries.length,
                error: errorQueries.length,
                queries: activeQueries, // Доступ к оригинальным запросам
            }
        };
    }, [queries, dataMerger, waitForAll, showPartialErrors]);

    // Показываем загрузку
    if (mergedState.isLoading) {
        return <LoadingComponent queriesInfo={mergedState.queriesInfo} />;
    }

    // Показываем ошибку
    if (mergedState.isError) {
        return (
            <ErrorComponent
                error={mergedState.error}
                queriesInfo={mergedState.queriesInfo}
                onRetry={() => {
                    // Вызываем refetch для всех запросов, которые поддерживают эту функцию
                    mergedState.queriesInfo.queries.forEach(query => {
                        if (query.refetch && typeof query.refetch === 'function') {
                            query.refetch();
                        }
                    });
                }}
            />
        );
    }

    // Если данных нет (например, все запросы не инициализированы)
    if (!mergedState.isSuccess || !mergedState.data) {
        return null;
    }

    // Рендерим успешный результат
    return children(mergedState.data, mergedState);
};

// Компонент загрузки по умолчанию
const DefaultLoadingComponent = ({ queriesInfo }) => (
    <div style={{
        padding: '20px',
        textAlign: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px',
        border: '1px solid #ddd'
    }}>
        <div style={{ marginBottom: '10px' }}>
            <div style={{
                display: 'inline-block',
                width: '20px',
                height: '20px',
                border: '2px solid #f3f3f3',
                borderTop: '2px solid #3498db',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
            }} />
        </div>
        <div>Загрузка данных...</div>
        {queriesInfo && (
            <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                {queriesInfo.success}/{queriesInfo.total} запросов завершено
            </div>
        )}
        <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
    </div>
);

// Компонент ошибки по умолчанию
const DefaultErrorComponent = ({ error, onRetry, queriesInfo }) => (
    <div style={{
        padding: '20px',
        backgroundColor: '#fee',
        border: '1px solid #fcc',
        borderRadius: '4px',
        color: '#c33'
    }}>
        <h4 style={{ margin: '0 0 10px 0' }}>Ошибка загрузки данных</h4>
        <div style={{ marginBottom: '10px' }}>
            {error?.message || 'Произошла неизвестная ошибка'}
        </div>
        {queriesInfo && (
            <div style={{ fontSize: '12px', marginBottom: '10px' }}>
                Ошибок: {queriesInfo.error}/{queriesInfo.total}
            </div>
        )}
        {onRetry && (
            <button
                onClick={onRetry}
                style={{
                    backgroundColor: '#3498db',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Повторить попытку
            </button>
        )}
        {error?.errors && (
            <details style={{ marginTop: '10px' }}>
                <summary>Детали ошибок</summary>
                <ul>
                    {error.errors.map((err, index) => (
                        <li key={index}>{err?.message || JSON.stringify(err)}</li>
                    ))}
                </ul>
            </details>
        )}
    </div>
);

// Хук для упрощения использования
export const useQueryMerger = (queries, options = {}) => {
    return useMemo(() => {
        const { dataMerger, waitForAll = true } = options;

        if (!queries || queries.length === 0) {
            return {
                isLoading: false,
                isError: true,
                error: new Error('No queries provided'),
                data: null,
                isSuccess: false,
            };
        }

        const activeQueries = queries.filter(query => query && !query.isUninitialized);

        if (activeQueries.length === 0) {
            return {
                isLoading: false,
                isError: false,
                error: null,
                data: null,
                isSuccess: false,
                isUninitialized: true,
            };
        }

        const isLoading = waitForAll
            ? activeQueries.some(query => query.isLoading)
            : activeQueries.every(query => query.isLoading);

        const errorQueries = activeQueries.filter(query => query.isError);
        const hasErrors = errorQueries.length > 0;
        const shouldShowError = waitForAll ? hasErrors : errorQueries.length === activeQueries.length;

        const errors = errorQueries.map(query => query.error);
        const error = errors.length === 1 ? errors[0] :
            errors.length > 1 ? { message: 'Multiple errors occurred', errors } : null;

        const successQueries = activeQueries.filter(query => query.isSuccess);
        const isSuccess = waitForAll
            ? successQueries.length === activeQueries.length
            : successQueries.length > 0;

        let data = null;
        if (isSuccess || (!waitForAll && successQueries.length > 0)) {
            data = dataMerger
                ? dataMerger(activeQueries)
                : activeQueries.map(query => query.data);
        }

        return {
            isLoading,
            isError: shouldShowError,
            error: shouldShowError ? error : null,
            data,
            isSuccess: isSuccess && !shouldShowError,
            isFetching: activeQueries.some(query => query.isFetching),
            refetch: () => {
                activeQueries.forEach(query => {
                    if (query.refetch && typeof query.refetch === 'function') {
                        query.refetch();
                    }
                });
            }
        };
    }, [queries, options]);
};
