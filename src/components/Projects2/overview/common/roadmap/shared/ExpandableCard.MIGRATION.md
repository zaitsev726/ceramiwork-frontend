# Migration Guide: ExpandableCard (Lazy Loading)

## 🔄 Переход на новый ленивый API

### Старый API (не ленивый) ❌

```tsx
<ExpandableCard
  compactContent={<CompactView />}
  expandedContent={<ExpandedView />}  // ❌ Рендерится сразу!
  collapseButtonText="Свернуть"
/>
```

**Проблема:** `expandedContent` рендерится сразу, все хуки внутри вызываются независимо от того, свернута карточка или
нет.

### Новый API (ленивый) ✅

```tsx
<ExpandableCard collapseButtonText="Свернуть">
  <ExpandableCard.Collapsed>
    <CompactView />
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    <ExpandedView />  // ✅ Рендерится ТОЛЬКО при раскрытии!
  </ExpandableCard.Expanded>
</ExpandableCard>
```

**Преимущество:** `ExpandedView` не рендерится пока карточка свернута. Хуки не вызываются, запросы к API не выполняются.

## 📋 Пошаговая инструкция миграции

### Шаг 1: Найти все использования старого API

Найти все файлы с `compactContent` и `expandedContent`:

```bash
grep -r "compactContent\|expandedContent" src/
```

### Шаг 2: Преобразовать каждое использование

#### Пример 1: Простое использование

**Было:**

```tsx
<ExpandableCard
  compactContent={
    <div className="flex gap-3">
      <span>Название</span>
    </div>
  }
  expandedContent={
    <div>
      <h3>Детали</h3>
      <p>Описание</p>
    </div>
  }
/>
```

**Стало:**

```tsx
<ExpandableCard>
  <ExpandableCard.Collapsed>
    <div className="flex gap-3">
      <span>Название</span>
    </div>
  </ExpandableCard.Collapsed>

  <ExpandableCard.Expanded>
    <div>
      <h3>Детали</h3>
      <p>Описание</p>
    </div>
  </ExpandableCard.Expanded>
</ExpandableCard>
```

#### Пример 2: С props

**Было:**

```tsx
<ExpandableCard
  defaultExpanded={false}
  collapseButtonText="Скрыть"
  expandedCardClassName="custom-class"
  onExpandedChange={handleChange}
  compactContent={<Compact />}
  expandedContent={<Expanded />}
/>
```

**Стало:**

```tsx
<ExpandableCard
  defaultExpanded={false}
  collapseButtonText="Скрыть"
  expandedCardClassName="custom-class"
  onExpandedChange={handleChange}>
  
  <ExpandableCard.Collapsed>
    <Compact />
  </ExpandableCard.Collapsed>

  <ExpandableCard.Expanded>
    <Expanded />
  </ExpandableCard.Expanded>
</ExpandableCard>
```

#### Пример 3: С компонентами, содержащими хуки (ВАЖНО!)

**Было (неоптимально):**

```tsx
const TrancheCard = ({ trancheId }) => {
  return (
    <ExpandableCard
      compactContent={<div>Транш {trancheId}</div>}
      expandedContent={
        <TrancheDetails trancheId={trancheId} />  // ❌ Хуки вызываются сразу!
      }
    />
  );
};

const TrancheDetails = ({ trancheId }) => {
  // ❌ Этот запрос выполняется сразу, даже если карточка свернута!
  const { data } = useGetActsQuery(trancheId);
  return <div>{data}</div>;
};
```

**Стало (оптимально):**

```tsx
const TrancheCard = ({ trancheId }) => {
  return (
    <ExpandableCard>
      <ExpandableCard.Collapsed>
        <div>Транш {trancheId}</div>
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        {/* ✅ Хуки вызываются ТОЛЬКО при раскрытии карточки! */}
        <TrancheDetails trancheId={trancheId} />
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

const TrancheDetails = ({ trancheId }) => {
  // ✅ Запрос выполняется только когда карточка развернута!
  const { data } = useGetActsQuery(trancheId);
  return <div>{data}</div>;
};
```

### Шаг 3: Проверить компиляцию

```bash
# Проверить TypeScript ошибки
npm run type-check

# Или запустить dev сервер
npm run dev
```

### Шаг 4: Тестирование

1. **Открыть DevTools → Console**
2. **Добавить console.log в компоненты внутри Expanded:**
   ```tsx
   <ExpandableCard.Expanded>
     {(() => {
       console.log('Expanded rendered!'); // Должен выводиться только при раскрытии
       return <YourComponent />;
     })()}
   </ExpandableCard.Expanded>
   ```
3. **Проверить:**
    - При загрузке страницы лог НЕ должен выводиться
    - При раскрытии карточки лог должен появиться
    - При сворачивании карточка должна исчезнуть

## ⚠️ Частые ошибки при миграции

### Ошибка 1: Забыли обернуть в Collapsed/Expanded

**Неправильно:**

```tsx
<ExpandableCard>
  <div>Компактный контент</div>  {/* ❌ Не обернуто! */}
  <div>Развернутый контент</div>  {/* ❌ Не обернуто! */}
</ExpandableCard>
```

**Правильно:**

```tsx
<ExpandableCard>
  <ExpandableCard.Collapsed>
    <div>Компактный контент</div>
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    <div>Развернутый контент</div>
  </ExpandableCard.Expanded>
</ExpandableCard>
```

### Ошибка 2: Вложенные Fragment

**Неправильно:**

```tsx
<ExpandableCard.Expanded>
  <>  {/* ❌ Лишний Fragment */}
    <Component1 />
    <Component2 />
  </>
</ExpandableCard.Expanded>
```

**Правильно:**

```tsx
<ExpandableCard.Expanded>
  {/* Можно добавлять несколько элементов напрямую */}
  <Component1 />
  <Component2 />
</ExpandableCard.Expanded>
```

### Ошибка 3: Props в неправильном месте

**Неправильно:**

```tsx
<ExpandableCard>
  <ExpandableCard.Collapsed collapseButtonText="Свернуть">  {/* ❌ */}
    <div>Контент</div>
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    <div>Контент</div>
  </ExpandableCard.Expanded>
</ExpandableCard>
```

**Правильно:**

```tsx
<ExpandableCard collapseButtonText="Свернуть">  {/* ✅ Props здесь */}
  <ExpandableCard.Collapsed>
    <div>Контент</div>
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    <div>Контент</div>
  </ExpandableCard.Expanded>
</ExpandableCard>
```

## 🎯 Когда миграция критична

Миграция особенно важна когда:

1. **Тяжелые вычисления в Expanded:**
   ```tsx
   // До миграции: вычисления выполняются всегда
   const heavyData = useMemo(() => processHeavyData(data), [data]);
   
   // После миграции: только при раскрытии
   ```

2. **API запросы в Expanded:**
   ```tsx
   // До миграции: запрос выполняется для всех карточек
   const { data } = useGetDetailsQuery(id);
   
   // После миграции: только для развернутой карточки
   ```

3. **Список из многих карточек:**
   ```tsx
   // До миграции: 100 карточек = 100 запросов сразу
   items.map(item => <ExpandableCard ... />)
   
   // После миграции: только запросы для развернутых карточек
   ```

## 📊 Ожидаемые улучшения

После миграции вы должны увидеть:

- ✅ **Меньше запросов к API** - только для развернутых карточек
- ✅ **Быстрее загрузка** - не вычисляется контент свернутых карточек
- ✅ **Меньше памяти** - не создаются DOM элементы для свернутого контента
- ✅ **Лучше UX** - плавная работа даже с большим списком карточек

## 🔍 Проверка успешной миграции

Checklist:

- [ ] Все `compactContent` заменены на `<ExpandableCard.Collapsed>`
- [ ] Все `expandedContent` заменены на `<ExpandableCard.Expanded>`
- [ ] Props остались на главном компоненте `<ExpandableCard>`
- [ ] TypeScript компилируется без ошибок
- [ ] В DevTools Console нет лишних логов от компонентов в Expanded
- [ ] Приложение работает без ошибок
- [ ] Карточки раскрываются и сворачиваются корректно

## 📚 Дополнительные ресурсы

- `ExpandableCard.tsx` - исходный код компонента
- `ExpandableCard.example.tsx` - примеры использования нового API
- `ExpandableCard.README.md` - полная документация
- `RoadmapViewer.tsx` - пример использования в проекте
