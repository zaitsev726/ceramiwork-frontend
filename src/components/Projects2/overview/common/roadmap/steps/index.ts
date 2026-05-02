/**
 * Step Modules - единая точка входа
 *
 * Импорт этого файла автоматически регистрирует все модули в StepRegistry
 */

// Импорт модулей (с автоматической регистрацией в реестре)
import './land-plot';
import './tranche-group';
import './fundraising';

// Re-exports для удобства
export * from './land-plot';
export * from './tranche-group';
export * from './fundraising';
