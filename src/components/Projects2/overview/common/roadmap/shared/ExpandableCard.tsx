import { Children, createContext, FC, isValidElement, ReactNode, useContext, useState } from 'react';
import { Collapsible } from '@/components/ui/collapsible';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

/**
 * Контекст для управления состоянием ExpandableCard
 */
interface ExpandableCardContextValue {
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
  collapseButtonText: string;
  expandedCardClassName: string;
}

const ExpandableCardContext = createContext<ExpandableCardContextValue | null>(null);

const useExpandableCard = () => {
  const context = useContext(ExpandableCardContext);
  if (!context) {
    throw new Error('ExpandableCard compound components must be used within ExpandableCard');
  }
  return context;
};

/**
 * Props для главного компонента ExpandableCard
 */
interface ExpandableCardProps {
  /** Дочерние элементы: Collapsed и Expanded */
  children: ReactNode;
  /** Начальное состояние (по умолчанию свернуто) */
  defaultExpanded?: boolean;
  /** Текст кнопки "свернуть" (по умолчанию "Свернуть") */
  collapseButtonText?: string;
  /** Дополнительные классы для развернутой карточки */
  expandedCardClassName?: string;
  /** Callback при изменении состояния */
  onExpandedChange?: (expanded: boolean) => void;
}

/**
 * Props для Collapsed компонента
 */
interface CollapsedProps {
  children: ReactNode;
}

/**
 * Props для Expanded компонента
 */
interface ExpandedProps {
  children: ReactNode;
}

/**
 * Переиспользуемый компонент разворачиваемой карточки (ленивый)
 *
 * Использует composition pattern для ленивой загрузки контента.
 * Контент внутри Expanded не рендерится и не вызывает хуки до момента раскрытия карточки.
 *
 * @example
 * <ExpandableCard collapseButtonText="Свернуть транш">
 *   <ExpandableCard.Collapsed>
 *     <div>Транш 1</div>
 *   </ExpandableCard.Collapsed>
 *   <ExpandableCard.Expanded>
 *     <TrancheDetails /> (Хуки вызовутся только при раскрытии)
 *   </ExpandableCard.Expanded>
 * </ExpandableCard>
 */
export const ExpandableCard: FC<ExpandableCardProps> & {
  Collapsed: FC<CollapsedProps>;
  Expanded: FC<ExpandedProps>;
} = ({
  children,
  defaultExpanded = false,
  collapseButtonText = 'Свернуть',
  expandedCardClassName = 'shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-accent',
  onExpandedChange
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const handleExpandedChange = (expanded: boolean) => {
    setIsExpanded(expanded);
    onExpandedChange?.(expanded);
  };

  // Извлекаем Collapsed и Expanded из children
  const childrenArray = Children.toArray(children);
  const collapsedChild = childrenArray.find(
    child => isValidElement(child) && child.type === ExpandableCard.Collapsed
  );
  const expandedChild = childrenArray.find(
    child => isValidElement(child) && child.type === ExpandableCard.Expanded
  );

  return (
    <ExpandableCardContext.Provider
      value={{
        isExpanded,
        setIsExpanded: handleExpandedChange,
        collapseButtonText,
        expandedCardClassName
      }}>
      <Collapsible open={isExpanded} onOpenChange={handleExpandedChange}>
        <div className='space-y-3'>
          {/* Компактная карточка (свернутое состояние) */}
          {!isExpanded && collapsedChild}

          {/* Развернутая карточка (ленивая загрузка - рендерится только когда isExpanded = true) */}
          {isExpanded && expandedChild}
        </div>
      </Collapsible>
    </ExpandableCardContext.Provider>
  );
};

/**
 * Компонент для отображения свернутого состояния
 */
const Collapsed: FC<CollapsedProps> = ({ children }) => {
  const { setIsExpanded } = useExpandableCard();

  return (
    <div
      onClick={() => setIsExpanded(true)}
      className='group cursor-pointer transition-all duration-300 hover:scale-[1.01] relative'>
      <div className='p-4 bg-gradient-to-r from-card to-muted/30 border border-border rounded-lg hover:shadow-md hover:border-accent/50 transition-all duration-300'>
        <div className='flex items-center justify-between gap-3'>
          {/* Компактный контент */}
          <div className='flex-1 min-w-0'>{children}</div>

          {/* Индикатор "Подробнее" с иконкой */}
          <div className='flex items-center gap-2 flex-shrink-0'>
            <span className='text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
              Подробнее
            </span>
            <ChevronDown className='h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:text-accent group-hover:translate-y-0.5' />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Компонент для отображения развернутого состояния (ленивый)
 */
const Expanded: FC<ExpandedProps> = ({ children }) => {
  const { setIsExpanded, collapseButtonText, expandedCardClassName } = useExpandableCard();

  return (
    <Card className={expandedCardClassName}>
      <CardContent className='p-6 space-y-4'>
        {/* Кнопка сворачивания */}
        <Button
          variant='ghost'
          size='sm'
          onClick={() => setIsExpanded(false)}
          className='w-full gap-2 hover:bg-accent/10 mb-2'>
          <ChevronDown className='h-4 w-4 transform rotate-180 transition-transform duration-200' />
          {collapseButtonText}
        </Button>

        {/* Развернутый контент */}
        {children}
      </CardContent>
    </Card>
  );
};

// Attach compound components
ExpandableCard.Collapsed = Collapsed;
ExpandableCard.Expanded = Expanded;
