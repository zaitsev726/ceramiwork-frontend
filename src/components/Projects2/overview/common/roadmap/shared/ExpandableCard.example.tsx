/**
 * ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ КОМПОНЕНТА ExpandableCard (ЛЕНИВАЯ ЗАГРУЗКА)
 *
 * Этот файл демонстрирует использование нового ленивого ExpandableCard
 * с паттерном composition (Collapsed/Expanded)
 */

import { FC } from 'react';
import { ExpandableCard } from './ExpandableCard';
import { Badge } from '@/components/ui/badge';
import { Calendar, DollarSign, User } from 'lucide-react';

/**
 * Пример 1: Простой вариант с базовым контентом
 */
export const SimpleExpandableCardExample: FC = () => {
  return (
    <ExpandableCard>
      <ExpandableCard.Collapsed>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold'>
            1
          </div>
          <div>
            <h4 className='font-semibold text-foreground'>Этап 1</h4>
            <p className='text-sm text-muted-foreground'>Сбор средств</p>
          </div>
        </div>
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        <div className='space-y-4'>
          <h3 className='text-xl font-bold text-foreground'>Детальная информация об этапе</h3>
          <p className='text-muted-foreground'>
            Здесь можно разместить любой контент: текст, таблицы, графики и т.д.
          </p>
        </div>
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

/**
 * Пример 2: Карточка с информацией о транзакции
 */
export const TransactionExpandableCardExample: FC = () => {
  return (
    <ExpandableCard collapseButtonText='Скрыть детали платежа'>
      <ExpandableCard.Collapsed>
        <div className='flex items-center gap-3 flex-1'>
          <DollarSign className='h-8 w-8 text-primary flex-shrink-0' />
          <div className='flex-1'>
            <div className='flex items-center gap-2 mb-1'>
              <h4 className='font-semibold text-foreground'>Платеж #12345</h4>
              <Badge variant='default' className='text-xs'>
                Выполнен
              </Badge>
            </div>
            <p className='text-sm text-muted-foreground'>1 500 000 ₽ • 15.10.2025</p>
          </div>
        </div>
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        <div className='space-y-6'>
          <div className='space-y-3'>
            <h3 className='text-lg font-bold text-foreground'>Информация о платеже</h3>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <p className='text-sm text-muted-foreground'>Сумма</p>
                <p className='text-lg font-bold text-foreground'>1 500 000 ₽</p>
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>Дата</p>
                <p className='text-lg font-semibold text-foreground'>15 октября 2025</p>
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>Статус</p>
                <Badge variant='default'>Выполнен</Badge>
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>Номер платежа</p>
                <p className='text-base font-medium text-foreground'>#12345</p>
              </div>
            </div>
          </div>
        </div>
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

/**
 * Пример 3: Карточка участника проекта
 */
export const ParticipantExpandableCardExample: FC = () => {
  return (
    <ExpandableCard
      collapseButtonText='Скрыть профиль участника'
      expandedCardClassName='shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary'>
      <ExpandableCard.Collapsed>
        <div className='flex items-center gap-3 flex-1'>
          <div className='w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center flex-shrink-0'>
            <User className='h-5 w-5' />
          </div>
          <div className='flex-1'>
            <h4 className='font-semibold text-foreground'>Иван Петров</h4>
            <p className='text-sm text-muted-foreground'>Инвестор • 10 проектов</p>
          </div>
        </div>
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        <div className='space-y-6'>
          <div className='flex items-center gap-4'>
            <div className='w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center'>
              <User className='h-8 w-8' />
            </div>
            <div>
              <h3 className='text-xl font-bold text-foreground'>Иван Петров</h3>
              <p className='text-muted-foreground'>Инвестор</p>
            </div>
          </div>

          <div className='grid grid-cols-3 gap-4'>
            <div className='p-4 bg-muted/50 rounded-lg'>
              <p className='text-sm text-muted-foreground mb-1'>Проектов</p>
              <p className='text-2xl font-bold text-foreground'>10</p>
            </div>
            <div className='p-4 bg-muted/50 rounded-lg'>
              <p className='text-sm text-muted-foreground mb-1'>Инвестировано</p>
              <p className='text-2xl font-bold text-foreground'>15M ₽</p>
            </div>
            <div className='p-4 bg-muted/50 rounded-lg'>
              <p className='text-sm text-muted-foreground mb-1'>С нами с</p>
              <p className='text-lg font-semibold text-foreground'>2023</p>
            </div>
          </div>
        </div>
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

/**
 * Пример 4: Карточка с callback (ленивая загрузка данных при раскрытии)
 */
export const LazyLoadExpandableCardExample: FC = () => {
  const handleExpandedChange = (expanded: boolean) => {
    if (expanded) {
      console.log('Карточка развернута - можно загрузить данные');
    }
  };

  return (
    <ExpandableCard onExpandedChange={handleExpandedChange}>
      <ExpandableCard.Collapsed>
        <div className='flex items-center gap-3'>
          <Calendar className='h-8 w-8 text-primary' />
          <div>
            <h4 className='font-semibold text-foreground'>Важное событие</h4>
            <p className='text-sm text-muted-foreground'>20 октября 2025</p>
          </div>
        </div>
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        {/* Этот контент рендерится ТОЛЬКО когда карточка развернута */}
        <LazyEventDetails />
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

/**
 * Компонент с хуками - вызовется только при раскрытии карточки
 */
const LazyEventDetails: FC = () => {
  // Эти хуки выполнятся только когда карточка развернута
  console.log('LazyEventDetails rendered - хуки вызваны');

  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-3'>
        <div className='w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center'>
          <Calendar className='h-6 w-6 text-primary' />
        </div>
        <div>
          <h3 className='text-xl font-bold text-foreground'>Важное событие</h3>
          <p className='text-sm text-muted-foreground'>20 октября 2025, 14:00</p>
        </div>
      </div>

      <div className='bg-accent/10 border border-accent rounded-lg p-4'>
        <p className='text-sm text-accent-foreground'>
          Это событие требует вашего внимания. Пожалуйста, ознакомьтесь с деталями.
        </p>
      </div>
    </div>
  );
};

/**
 * Пример 5: Список ленивых карточек
 */
export const ExpandableCardListExample: FC = () => {
  const items = [
    { id: 1, title: 'Элемент 1', amount: 1000000 },
    { id: 2, title: 'Элемент 2', amount: 2500000 },
    { id: 3, title: 'Элемент 3', amount: 750000 }
  ];

  return (
    <div className='space-y-3'>
      {items.map(item => (
        <ExpandableCard key={item.id} collapseButtonText={`Свернуть ${item.title}`}>
          <ExpandableCard.Collapsed>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm'>
                {item.id}
              </div>
              <div className='flex-1'>
                <h4 className='font-semibold text-foreground'>{item.title}</h4>
                <p className='text-sm text-muted-foreground'>
                  {new Intl.NumberFormat('ru-RU', {
                    style: 'currency',
                    currency: 'RUB',
                    minimumFractionDigits: 0
                  }).format(item.amount)}
                </p>
              </div>
            </div>
          </ExpandableCard.Collapsed>

          <ExpandableCard.Expanded>
            {/* Детали загружаются ТОЛЬКО при раскрытии этой конкретной карточки */}
            <LazyItemDetails itemId={item.id} amount={item.amount} title={item.title} />
          </ExpandableCard.Expanded>
        </ExpandableCard>
      ))}
    </div>
  );
};

const LazyItemDetails: FC<{ itemId: number; amount: number; title: string }> = ({
  itemId,
  amount,
  title
}) => {
  // Хуки вызываются только когда эта карточка развернута
  console.log(`LazyItemDetails для элемента ${itemId} - хуки вызваны`);

  return (
    <div className='space-y-4'>
      <h3 className='text-lg font-bold text-foreground'>{title}</h3>
      <div className='bg-gradient-to-r from-muted/30 to-accent/10 rounded-lg p-4 border border-accent/20'>
        <p className='text-sm text-muted-foreground mb-2'>Сумма</p>
        <p className='text-2xl font-bold text-foreground'>
          {new Intl.NumberFormat('ru-RU', {
            style: 'currency',
            currency: 'RUB',
            minimumFractionDigits: 0
          }).format(amount)}
        </p>
      </div>
      <p className='text-sm text-muted-foreground'>
        Дополнительная информация об элементе {itemId}
      </p>
    </div>
  );
};
