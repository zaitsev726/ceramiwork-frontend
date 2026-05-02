/**
 * Общие утилиты для компонентов дорожной карты
 */

import { ReactElement } from 'react';
import { Layers, MapPin, TrendingUp } from 'lucide-react';

/**
 * Единая функция для определения варианта Badge по статусу
 */
export const getStatusBadgeVariant = (
  status: string
): 'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success' => {
  const statusMap: Record<
    string,
    'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success'
  > = {
    // Успешные состояния
    COMPLETED: 'default',

    // Промежуточные/ожидающие
    WAITING_FOR_SIGNATURE_BY_ADMIN: 'warning',
    WAITING_FOR_SIGNATURE_BY_CUSTOMER: 'warning',
    AWAITING_MONEY: 'warning',

    // Активные процессы
    IN_PROGRESS: 'info',

    // Новые/неактивные
    NEW: 'outline',

    // Ошибки
    ERROR: 'destructive',
    CANCELLED: 'destructive'
  };

  return statusMap[status] || 'outline';
};

/**
 * Единая функция для получения читаемой метки статуса
 */
export const getStatusLabel = (status: string): string => {
  const labelMap: Record<string, string> = {
    COMPLETED: 'Завершено',
    WAITING_FOR_SIGNATURE_BY_ADMIN: 'Ожидает подпись администратора',
    WAITING_FOR_SIGNATURE_BY_CUSTOMER: 'Ожидает вашу подпись',
    AWAITING_MONEY: 'Ожидает оплаты',
    IN_PROGRESS: 'В процессе',
    NEW: 'Новый',
    ERROR: 'Ошибка',
    CANCELLED: 'Отменен'
  };

  return labelMap[status] || status;
};

/**
 * Единая функция для форматирования валюты
 */
export const formatCurrency = (amount?: number): string => {
  if (!amount) return 'Не указана';
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0
  }).format(amount);
};

/**
 * Получить иконку для типа этапа LAND_PLOT
 */
export const getLandPlotIcon = (className: string = 'h-4 w-4 text-primary'): ReactElement => (
  <MapPin className={className} />
);

/**
 * Получить иконку для типа этапа FUNDRAISING
 */
export const getFundraisingIcon = (className: string = 'h-4 w-4 text-primary'): ReactElement => (
  <TrendingUp className={className} />
);

/**
 * Получить иконку для типа этапа TRANCHE_GROUP
 */
export const getTrancheGroupIcon = (className: string = 'h-4 w-4 text-primary'): ReactElement => (
  <Layers className={className} />
);
