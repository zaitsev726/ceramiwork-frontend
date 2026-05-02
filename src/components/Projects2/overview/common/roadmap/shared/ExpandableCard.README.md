# ExpandableCard Component (Lazy Loading)

Переиспользуемый компонент разворачиваемой карточки с премиальным дизайном и **ленивой загрузкой**.

## 🎯 Назначение

Компонент `ExpandableCard` позволяет отображать информацию в двух режимах:

- **Компактный режим** - маленькая карточка с градиентом и hover-эффектами
- **Развернутый режим** - полноценная карточка с детальной информацией и кнопкой "свернуть"

## ✨ Особенности

- ✅ **Ленивая загрузка** - контент `Expanded` не рендерится пока карточка свернута
- ✅ **Нет лишних вычислений** - хуки внутри `Expanded` не вызываются до раскрытия
- ✅ **Премиальный дизайн** - градиенты, тени, плавные переходы
- ✅ **Hover-эффекты** - текст "Подробнее", анимация иконки
- ✅ **Composition Pattern** - как в shadcn компонентах (Collapsed/Expanded)
- ✅ **TypeScript** - строгая типизация
- ✅ **Accessibility** - семантическая разметка, keyboard navigation
- ✅ **Callbacks** - отслеживание состояния

## 🚀 Новый API (Compound Components)

Используется паттерн composition через вложенные компоненты:

```tsx
<ExpandableCard>
  <ExpandableCard.Collapsed>
    {/* Всегда рендерится */}
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    {/* Рендерится ТОЛЬКО когда карточка развернута */}
    {/* Хуки вызываются ТОЛЬКО при раскрытии */}
  </ExpandableCard.Expanded>
</ExpandableCard>
```

## 📦 Использование

### Базовый пример (ленивый)

```tsx
import { ExpandableCard } from '@/components/Projects2/overview/common/roadmap/shared/ExpandableCard';

<ExpandableCard>
  <ExpandableCard.Collapsed>
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary">1</div>
      <span>Краткая информация</span>
    </div>
  </ExpandableCard.Collapsed>

  <ExpandableCard.Expanded>
    {/* Этот компонент и его хуки вызовутся только при раскрытии */}
    <DetailedView />
  </ExpandableCard.Expanded>
</ExpandableCard>
```

### С кастомизацией

```tsx
<ExpandableCard
  defaultExpanded={false}
  collapseButtonText="Скрыть детали"
  expandedCardClassName="shadow-xl border-2 border-primary"
  onExpandedChange={(expanded) => {
    if (expanded) {
      console.log('Карточка развернута - можно загрузить данные');
    }
  }}>
  
  <ExpandableCard.Collapsed>
    <MyCompactView />
  </ExpandableCard.Collapsed>

  <ExpandableCard.Expanded>
    <MyDetailedViewWithHooks /> {/* Хуки вызовутся только при раскрытии */}
  </ExpandableCard.Expanded>
</ExpandableCard>
```

### Пример с RTK Query (ленивая загрузка данных)

```tsx
const TrancheCard = ({ trancheId }) => {
  return (
    <ExpandableCard>
      <ExpandableCard.Collapsed>
        <div>Транш #{trancheId}</div>
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        {/* useGetActsQuery вызовется ТОЛЬКО при раскрытии карточки */}
        <LazyTrancheDetails trancheId={trancheId} />
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

const LazyTrancheDetails = ({ trancheId }) => {
  // Этот запрос выполнится только когда карточка развернута
  const { data } = useGetActsQuery(trancheId);
  
  return <div>{/* Детали */}</div>;
};
```

## 🔧 Props

### ExpandableCard (главный компонент)

| Prop                    | Тип                           | Обязательный | По умолчанию | Описание                                  |
|-------------------------|-------------------------------|--------------|--------------|-------------------------------------------|
| `children`              | `ReactNode`                   | ✅ Да         | -            | Вложенные Collapsed и Expanded компоненты |
| `defaultExpanded`       | `boolean`                     | ❌ Нет        | `false`      | Начальное состояние                       |
| `collapseButtonText`    | `string`                      | ❌ Нет        | `"Свернуть"` | Текст кнопки сворачивания                 |
| `expandedCardClassName` | `string`                      | ❌ Нет        | См. код      | CSS классы для развернутой карточки       |
| `onExpandedChange`      | `(expanded: boolean) => void` | ❌ Нет        | -            | Callback при изменении состояния          |

### ExpandableCard.Collapsed

| Prop       | Тип         | Описание                        |
|------------|-------------|---------------------------------|
| `children` | `ReactNode` | Контент компактного отображения |

### ExpandableCard.Expanded

| Prop       | Тип         | Описание                                   |
|------------|-------------|--------------------------------------------|
| `children` | `ReactNode` | Контент развернутого отображения (ленивый) |

## 💡 Ключевое преимущество: Ленивая загрузка

### ❌ Старый подход (не ленивый):

```tsx
<ExpandableCard
  compactContent={<Compact />}
  expandedContent={<Expanded />}  // Рендерится сразу!
/>

// Проблема: <Expanded /> рендерится сразу, все хуки вызываются
```

### ✅ Новый подход (ленивый):

```tsx
<ExpandableCard>
  <ExpandableCard.Collapsed>
    <Compact />
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    <Expanded />  // Рендерится ТОЛЬКО при раскрытии!
  </ExpandableCard.Expanded>
</ExpandableCard>

// Преимущество: <Expanded /> не рендерится пока карточка свернута
// Хуки не вызываются, запросы не выполняются
```

## 🎨 Стили по умолчанию

### Компактная карточка (свернутая)

- Градиент: `from-card to-muted/30`
- Border: `border-border`
- Hover: тень + изменение цвета border на `accent/50`
- Масштабирование при hover: `scale-[1.01]`
- Текст "Подробнее" появляется при наведении
- Иконка ChevronDown с анимацией

### Развернутая карточка

- Тень: `shadow-lg` с `hover:shadow-xl`
- Акцентная граница слева: `border-l-4 border-l-accent`
- Padding: `p-6`
- Spacing между элементами: `space-y-4`
- Плавные переходы: `transition-all duration-300`

## 📚 Примеры использования

Смотрите файл `ExpandableCard.example.tsx` для полных примеров:

1. **Простой вариант** - базовый пример с ленивой загрузкой
2. **Транзакция** - карточка с информацией о платеже
3. **Участник проекта** - профиль пользователя
4. **Ленивая загрузка данных** - с callback и RTK Query
5. **Список** - несколько ленивых карточек подряд

## 🔄 Текущее использование в проекте

### RoadmapViewer - TrancheWithActs (ленивая загрузка актов)

```tsx
<ExpandableCard collapseButtonText="Свернуть транш">
  <ExpandableCard.Collapsed>
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary">
        {orderNumber}
      </div>
      <div>
        <h4>{tranche.title}</h4>
        <Badge>{statusLabel}</Badge>
        <p>{formatCurrency(tranche.amount)}</p>
      </div>
    </div>
  </ExpandableCard.Collapsed>

  <ExpandableCard.Expanded>
    {/* TrancheCard и ActViewer рендерятся ТОЛЬКО при раскрытии */}
    {/* Запросы к API выполняются ТОЛЬКО при раскрытии */}
    <TrancheCard tranche={tranche} mode="view" />
    <ActViewer trancheId={tranche.id} />
  </ExpandableCard.Expanded>
</ExpandableCard>
```

**Результат:** Акты загружаются только для развернутого транша, экономия запросов к API!

## 🎯 Когда использовать

✅ **Используй ExpandableCard когда:**

- Нужно показать список элементов с детальной информацией
- Детали содержат тяжелые вычисления или запросы к API
- Информация занимает много места в развернутом виде
- Пользователь должен выбрать конкретный элемент для просмотра
- Требуется премиальный дизайн с плавными переходами
- **Важно**: Хочешь ленивую загрузку компонентов и хуков

❌ **НЕ используй ExpandableCard когда:**

- Вся информация умещается в одну карточку
- Нужна постоянная видимость всех данных
- Требуется одновременное раскрытие нескольких элементов (используй Accordion)
- Детали не содержат тяжелых вычислений

## 🔮 Техническая реализация

### Паттерн Compound Components

Используется context + composition для создания API как в shadcn:

```tsx
// Context для управления состоянием
const ExpandableCardContext = createContext<...>();

// Главный компонент
export const ExpandableCard = ({ children, ... }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <Context.Provider value={{ isExpanded, setIsExpanded }}>
      {!isExpanded && <CollapsedChild />}
      {isExpanded && <ExpandedChild />}  {/* Ленивый рендеринг */}
    </Context.Provider>
  );
};

// Вложенные компоненты
ExpandableCard.Collapsed = ({ children }) => { ... };
ExpandableCard.Expanded = ({ children }) => { ... };
```

### Ленивый рендеринг

Ключевая строка для ленивости:

```tsx
{isExpanded && expandedChild}  // Рендерится ТОЛЬКО когда isExpanded = true
```

React не вызывает хуки компонентов, которые не рендерятся!

## 📝 Примечания

- Компонент использует shadcn UI компоненты: `Card`, `Button`, `Collapsible`
- Все стили следуют премиальному дизайну из `webcode.prompt.md`
- Использует системные цвета темы (primary, accent, muted)
- Полностью типизирован с TypeScript
- **НОВОЕ:** Composition pattern как в shadcn (Tabs, Accordion, etc.)
- **НОВОЕ:** Ленивая загрузка контента для оптимизации производительности

## 🎨 Стили по умолчанию

### Компактная карточка (свернутая)

- Градиент: `from-card to-muted/30`
- Border: `border-border`
- Hover: тень + изменение цвета border на `accent/50`
- Масштабирование при hover: `scale-[1.01]`
- Текст "Подробнее" появляется при наведении
- Иконка ChevronDown с анимацией

### Развернутая карточка

- Тень: `shadow-lg` с `hover:shadow-xl`
- Акцентная граница слева: `border-l-4 border-l-accent`
- Padding: `p-6`
- Spacing между элементами: `space-y-4`
- Плавные переходы: `transition-all duration-300`

## 📚 Примеры использования

Смотрите файл `ExpandableCard.example.tsx` для полных примеров:

1. **Простой вариант** - базовый пример
2. **Транзакция** - карточка с информацией о платеже
3. **Участник проекта** - профиль пользователя
4. **Кастомный стиль** - с callback и custom классами
5. **Список** - несколько карточек подряд

## 🔄 Текущее использование в проекте

### RoadmapViewer - TrancheWithActs

```tsx
<ExpandableCard
  collapseButtonText="Свернуть транш"
  compactContent={
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary">
        {orderNumber}
      </div>
      <div>
        <h4>{tranche.title}</h4>
        <Badge>{statusLabel}</Badge>
        <p>{formatCurrency(tranche.amount)}</p>
      </div>
    </div>
  }
  expandedContent={
    <>
      <TrancheCard tranche={tranche} mode="view" />
      <ActViewer trancheId={tranche.id} />
    </>
  }
/>
```

## 🎯 Когда использовать

✅ **Используй ExpandableCard когда:**

- Нужно показать список элементов с детальной информацией
- Информация занимает много места в развернутом виде
- Пользователь должен выбрать конкретный элемент для просмотра
- Требуется премиальный дизайн с плавными переходами

❌ **НЕ используй ExpandableCard когда:**

- Вся информация умещается в одну карточку
- Нужна постоянная видимость всех данных
- Требуется одновременное раскрытие нескольких элементов (используй Accordion)

## 🔮 Возможные улучшения

- [ ] Добавить анимацию раскрытия/сворачивания контента
- [ ] Поддержка разных размеров (sm, md, lg)
- [ ] Режим "группа" - только одна карточка может быть развернута
- [ ] Lazy loading контента развернутой карточки
- [ ] Кастомные иконки вместо ChevronDown

## 📝 Примечания

- Компонент использует shadcn UI компоненты: `Card`, `Button`, `Collapsible`
- Все стили следуют премиальному дизайну из `webcode.prompt.md`
- Использует системные цвета темы (primary, accent, muted)
- Полностью типизирован с TypeScript
