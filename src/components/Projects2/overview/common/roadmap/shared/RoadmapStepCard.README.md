# RoadmapStepCard - Компонент единообразного оформления этапов

## 📋 Обзор

`RoadmapStepCard` и `RoadmapStepHeader` — переиспользуемые компоненты для единообразного визуального оформления всех
этапов дорожной карты.

## 🎨 Визуальные особенности

### Единый стиль для всех этапов:

- ✅ **Зеленая акцентная линия** слева (`border-l-4 border-l-accent`)
- ✅ **Градиентный фон** заголовка (`bg-gradient-to-r from-accent/10 to-muted/20`)
- ✅ **Иконка этапа** с emoji или React компонентом
- ✅ **Badge статуса** с семантическими цветами (success/warning/info/destructive)
- ✅ **Премиальные тени** (`shadow-lg`)
- ✅ **Типографика**: `text-xl font-semibold text-foreground`

## 📦 Компоненты

### 1. RoadmapStepCard

Полноценная карточка для этапов **без расширения** (например, `LandPlotParticipantCard`).

**Импорт:**

```typescript
import { RoadmapStepCard } from '../../../shared/RoadmapStepCard';
```

**Props:**

```typescript
interface RoadmapStepCardProps {
  title: string;              // Заголовок этапа
  icon?: ReactNode;           // Иконка (emoji или компонент)
  statusVariant?: ...;        // Вариант Badge
  statusLabel?: string;       // Текст статуса
  children: ReactNode;        // Содержимое
  className?: string;         // Доп. классы для Card
  headerClassName?: string;   // Доп. классы для CardHeader
  contentClassName?: string;  // Доп. классы для CardContent
}
```

**Пример:**

```tsx
<RoadmapStepCard
  title="Покупка земли"
  icon={LAND_PLOT_META.icon}
  statusVariant={getStatusBadgeVariant(share.status)}
  statusLabel={getStatusLabel(share.status)}
>
  {/* Контент этапа */}
  <div className="space-y-6">
    <InfoSection />
    <ProgressBar />
    <Actions />
  </div>
</RoadmapStepCard>
```

---

### 2. RoadmapStepHeader

Компактный заголовок для **свернутого состояния** в `ExpandableCard`.

**Импорт:**

```typescript
import { RoadmapStepHeader } from '../../../shared/RoadmapStepCard';
```

**Props:**

```typescript
interface RoadmapStepHeaderProps {
  title: string;              // Заголовок этапа
  icon?: ReactNode;           // Иконка (React компонент)
  subtitle?: string;          // Подзаголовок (сумма, детали)
  statusVariant?: ...;        // Вариант Badge
  statusLabel?: string;       // Текст статуса
  className?: string;         // Доп. классы
}
```

**Пример:**

```tsx
<ExpandableCard.Collapsed>
  <RoadmapStepHeader
    title="Транш 1: Фундамент"
    icon={<Layers className="h-5 w-5 text-primary" />}
    subtitle="5 000 000 ₽"
    statusVariant="info"
    statusLabel="Строится"
  />
</ExpandableCard.Collapsed>
```

---

## 🔄 Миграция компонентов

### До: LandPlotParticipantCard (старый стиль)

```tsx
// ❌ Старый подход - дублирование стилей
<Card className='shadow-lg border-l-4 border-l-accent'>
  <CardHeader className='bg-gradient-to-r from-accent/10 to-muted/20'>
    <div className='flex items-center justify-between'>
      <CardTitle className='text-xl font-semibold text-foreground flex items-center gap-2'>
        <span className='text-2xl'>{LAND_PLOT_META.icon}</span>
        {step.title}
      </CardTitle>
      <Badge variant={statusVariant}>{statusLabel}</Badge>
    </div>
  </CardHeader>
  <CardContent className='space-y-6 pt-6'>
    {/* Контент */}
  </CardContent>
</Card>
```

### После: LandPlotParticipantCard (новый стиль)

```tsx
// ✅ Новый подход - переиспользуемый компонент
<RoadmapStepCard
  title={step.title}
  icon={LAND_PLOT_META.icon}
  statusVariant={statusVariant}
  statusLabel={statusLabel}
>
  {/* Контент */}
</RoadmapStepCard>
```

**Преимущества:**

- 🔹 Сокращение кода на ~10 строк
- 🔹 Единообразный стиль
- 🔹 Легкая поддержка (изменения в одном месте)

---

### До: FundraisingParticipantCard (старый стиль)

```tsx
// ❌ Старый подход - ручное создание заголовка
<ExpandableCard.Collapsed>
  <div className="flex items-center justify-between gap-4">
    <div className="flex items-center gap-3 flex-1 min-w-0">
      <div className="bg-primary/10 rounded-lg p-2 flex-shrink-0">
        <DollarSign className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground truncate">
          Доля №{share.publicId}
        </h4>
        <p className="text-sm text-muted-foreground">
          {share.amount?.toLocaleString('ru-RU') ?? 0} ₽
        </p>
      </div>
    </div>
    <Badge variant={statusVariant} className="flex-shrink-0 shadow-sm">
      {statusLabel}
    </Badge>
  </div>
</ExpandableCard.Collapsed>
```

### После: FundraisingParticipantCard (новый стиль)

```tsx
// ✅ Новый подход - компактный компонент
<ExpandableCard.Collapsed>
  <RoadmapStepHeader
    title={`Доля №${share.publicId}`}
    icon={<DollarSign className="h-5 w-5 text-primary" />}
    subtitle={`${share.amount?.toLocaleString('ru-RU') ?? 0} ₽`}
    statusVariant={statusVariant}
    statusLabel={statusLabel}
  />
</ExpandableCard.Collapsed>
```

**Преимущества:**

- 🔹 Сокращение кода на ~18 строк
- 🔹 Единообразная структура
- 🔹 Типобезопасность

---

## 📂 Файловая структура

```
roadmap/
├── shared/
│   ├── RoadmapStepCard.tsx          # ← Новый компонент
│   ├── ExpandableCard.tsx           # Используется вместе
│   └── index.ts                     # Экспорт компонентов
│
├── steps/
│   ├── land-plot/
│   │   └── components/
│   │       └── LandPlotParticipantCard.tsx    # ✅ Использует RoadmapStepCard
│   │
│   ├── fundraising/
│   │   └── components/
│   │       └── FundraisingParticipantCard.tsx # ✅ Использует RoadmapStepHeader
│   │
│   └── tranche-group/
│       └── components/
│           └── TrancheGroupParticipantCard.tsx # ✅ Использует RoadmapStepHeader
```

---

## 🎯 Когда использовать

### RoadmapStepCard (полноценная карточка)

✅ **Используй когда:**

- Этап **НЕ расширяется** (нет Collapsed/Expanded состояний)
- Нужна полная карточка с заголовком и контентом
- Пример: `LandPlotParticipantCard`, `ConstructionParticipantCard`

❌ **НЕ используй когда:**

- Этап использует `ExpandableCard` (есть свернутое/развернутое состояния)

---

### RoadmapStepHeader (компактный заголовок)

✅ **Используй когда:**

- Этап **расширяется** через `ExpandableCard`
- Нужен только заголовок для `ExpandableCard.Collapsed`
- Пример: `FundraisingParticipantCard`, `TrancheGroupParticipantCard`

❌ **НЕ используй когда:**

- Нужна полная карточка без расширения

---

## 🔍 Анатомия компонентов

### RoadmapStepCard

```
┌─────────────────────────────────────────────────┐
│ ║ CardHeader (gradient background)              │ ← border-l-4 border-l-accent
│ ║   🏗️ [Title]              [Status Badge]      │
├─────────────────────────────────────────────────┤
│   CardContent (space-y-6 pt-6)                  │
│   ┌───────────────────────────────────────┐     │
│   │ Children (ваш контент)                 │     │
│   │ - InfoSection                          │     │
│   │ - ProgressBar                          │     │
│   │ - Actions                              │     │
│   └───────────────────────────────────────┘     │
└─────────────────────────────────────────────────┘
```

### RoadmapStepHeader

```
┌───────────────────────────────────────────────┐
│ [Icon] Title                   [Status Badge] │
│        Subtitle                                │
└───────────────────────────────────────────────┘
```

---

## ✅ Преимущества

1. **Единообразие** - все этапы выглядят одинаково
2. **DRY принцип** - нет дублирования стилей
3. **Масштабируемость** - легко добавить новые этапы
4. **Поддержка** - изменения стиля в одном месте
5. **Типобезопасность** - TypeScript валидация
6. **Читаемость** - меньше кода, понятнее структура

---

## 📚 См. также

- `/docs/ux/roadmap-ui-guidelines.md` - Гайдлайны дизайна
- `ExpandableCard.README.md` - Документация по раскрывающимся карточкам
- `DESIGN_SYSTEM_COLORS.md` - Цветовая система

---

**Создано:** 30.11.2025  
**Автор:** Component Developer Agent  
**Версия:** 1.0.0
