# UX/UI Guidelines: Дорожная карта проекта

> **Дата:** 30 ноября 2025  
> **Статус:** Ready for Development  
> **Источник анализа:** Все компоненты дорожной карты (Fundraising, LandPlot, TrancheGroup)

---

## 1. Краткий обзор

### Что проектируем:

Унифицированная система визуального оформления дорожной карты проекта, которая отображает различные этапы (FUNDRAISING,
LAND_PLOT, TRANCHE_GROUP) в трех режимах: администрирование (ADMIN_EDIT), участие (PARTICIPANT_VIEW) и публичный
просмотр (PUBLIC_VIEW).

### Проблема:

После рефакторинга код стал более структурированным, но визуальное оформление карточек **непоследовательно**:

- Разные стили заголовков
- Несогласованное использование цветов
- Различные подходы к отображению статусов
- Отсутствие единых spacing и typography правил

### Решение:

Создание единого UI kit для всех компонентов дорожной карты с четкими правилами использования цветов, типографики,
отступов и интерактивных элементов.

---

## 2. Анализ текущего состояния

### 2.1 Выявленные проблемы

#### 🔴 Критические несоответствия:

1. **Заголовки карточек (CardTitle)**
    - **FundraisingAdminCard:** `text-xl font-semibold text-foreground`
    - **TrancheGroupAdminCard:** `text-xl font-semibold text-foreground` ✅
    - **LandPlotViewerCard:** `text-xl font-bold text-foreground` ⚠️ (использует `font-bold` вместо `font-semibold`)
    - **FundraisingViewerCard:** `text-lg font-semibold text-foreground` ⚠️ (использует `text-lg` вместо `text-xl`)

2. **Иконки этапов**
    - **Fundraising:** `text-2xl` emoji в заголовке
    - **TrancheGroup:** `text-2xl` emoji в заголовке
    - **LandPlotViewer:** `text-2xl` emoji в заголовке ✅
    - **Но:** в viewer картах используется дополнительная обертка `bg-primary/10 rounded-lg p-2` для иконок

3. **Кнопки действий (Edit/Delete)**
    - **FundraisingAdmin:** `hover:bg-accent` (Edit), `hover:bg-destructive hover:text-destructive-foreground` (Delete)
    - **TrancheGroupAdmin:** Идентично ✅
    - **StepCard:** `hover:bg-accent` (Edit), `hover:bg-destructive hover:text-destructive-foreground` (Delete) ✅
    - Консистентно, но нет явного стандарта

4. **Статусные бэджи**
    - **Fundraising:** использует `variant="outline"` для всех статусов долей
    - **TrancheGroup:** использует функцию `getTrancheStatusBadgeVariant()` с разными вариантами
    - **LandPlotParticipant:** использует собственную функцию `getShareStatusBadge()` с другими вариантами
    - **Несогласованность:** отсутствует единая система маппинга статусов на варианты Badge

5. **Card классы**
    - **Admin карточки:** `transition-all hover:shadow-lg`
    - **Viewer карточки:** `transition-all hover:shadow-md` (меньше тень)
    - **Participant (ExpandableCard):**
      `shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary` (при раскрытии)
    - **Различие:** интенсивность теней и анимаций не унифицирована

#### 🟡 Средней важности:

6. **Прогресс бары**
    - **Везде используется:** `<Progress value={X} className="h-2" />`
    - Консистентно ✅

7. **Информационные блоки**
    - **FundraisingParticipant:** `bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-5 border border-primary/10`
    - **LandPlotViewer:** `bg-muted/50` для Alert
    - **TrancheGroup:** `bg-muted/30 rounded-md border border-border` для рядов
    - **Несогласованность:** разные подходы к фоновым цветам

8. **Spacing**
    - **CardContent:** везде `space-y-4`
    - **Вложенные секции:** `space-y-2`, `space-y-3`, `space-y-6` (разбросано)

9. **Typography для второстепенного текста**
    - Везде используется `text-muted-foreground`, но размеры варьируются:
    - `text-sm`, `text-xs`, без модификатора

#### 🟢 Хорошо реализовано:

10. **Единый формат валюты:**
    ```tsx
    amount.toLocaleString('ru-RU') + ' ₽'
    ```

11. **Консистентное использование lucide-react иконок**

12. **Compound компонент ExpandableCard** с ленивой загрузкой

---

### 2.2 Расширенная цветовая палитра

#### Проблема:

В текущей цветовой системе (DESIGN_SYSTEM_COLORS.md) отсутствуют цвета для важных UI состояний:

- ⚠️ **Warning** (предупреждения, ожидающие действия)
- ℹ️ **Info** (информационные сообщения)
- ✅ **Success** (успешные операции, завершенные этапы)

#### Предлагаемые дополнения к DESIGN_SYSTEM_COLORS.md:

```css
/* Light Theme - Дополнительные статусные цвета */

/* Warning - для ожидающих действий, промежуточных состояний */
--warning: 38 92% 50%;           /* #F59E0B - Amber 500 */
--warning-foreground: 48 96% 89%; /* #FEF3C7 - Amber 100 */

/* Info - для информационных блоков */
--info: 217 91% 60%;             /* #3B82F6 - Blue 500 */
--info-foreground: 214 100% 97%; /* #DBEAFE - Blue 100 */

/* Success - для завершенных этапов */
--success: 142 76% 36%;          /* #16A34A - Green 600 */
--success-foreground: 138 76% 97%; /* #DCFCE7 - Green 100 */

/* Dark Theme - Дополнительные статусные цвета */

/* Warning - более яркий для темной темы */
--warning: 38 92% 50%;           /* #F59E0B - Amber 500 */
--warning-foreground: 48 96% 89%; /* #FEF3C7 - Amber 100 */

/* Info - более мягкий для темной темы */
--info: 217 91% 60%;             /* #3B82F6 - Blue 500 */
--info-foreground: 214 100% 97%; /* #DBEAFE - Blue 100 */

/* Success - более яркий для темной темы */
--success: 142 71% 45%;          /* #22C55E - Green 500 */
--success-foreground: 138 76% 97%; /* #DCFCE7 - Green 100 */
```

#### Использование новых цветов:

| Статус                   | Цвет          | Badge Variant | Применение                                    |
|--------------------------|---------------|---------------|-----------------------------------------------|
| Завершено (COMPLETED)    | `success`     | `default`     | Зеленый фон, белый текст                      |
| Ожидание (WAITING_*)     | `warning`     | `secondary`   | Желто-оранжевый фон, темный текст             |
| В процессе (IN_PROGRESS) | `info`        | `outline`     | Синяя обводка, синий текст                    |
| Ошибка (ERROR)           | `destructive` | `destructive` | Красный фон, белый текст (уже есть в системе) |
| Новый (NEW)              | `muted`       | `outline`     | Серая обводка, серый текст                    |

---

## 3. UI Kit: Универсальные компоненты

### 3.1 Card Header (Заголовок карточки)

#### Правило:

Все заголовки карточек должны быть **едиными** независимо от режима и типа этапа.

```tsx
<CardHeader>
  <div className="flex items-center justify-between">
    <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
      <span className="text-2xl">{STEP_ICON}</span>
      {step.title}
    </CardTitle>
    {/* Действия справа (Edit/Delete/Badge) */}
  </div>
</CardHeader>
```

#### Обязательные классы:

- **CardTitle:** `text-xl font-semibold text-foreground flex items-center gap-2`
- **Иконка этапа:** `text-2xl` (emoji)
- **Gap между иконкой и текстом:** `gap-2`

#### Вариации по режимам:

**Admin режим (ADMIN_EDIT):**

```tsx
<div className="flex items-center gap-2">
  <Button variant="ghost" size="icon" onClick={onEdit} className="hover:bg-accent">
    <Edit className="h-4 w-4" />
  </Button>
  <Button 
    variant="ghost" 
    size="icon" 
    onClick={onDelete} 
    className="hover:bg-destructive hover:text-destructive-foreground"
  >
    <Trash2 className="h-4 w-4" />
  </Button>
</div>
```

**Viewer режим (PUBLIC_VIEW):**

```tsx
<Badge variant="outline" className="bg-accent/10">
  <MapPin className="h-3 w-3 mr-1" />
  {STEP_TYPE_LABEL}
</Badge>
```

**Participant режим (PARTICIPANT_VIEW):**

- Используется в `ExpandableCard.Collapsed`
- Иконка в обертке: `bg-primary/10 rounded-lg p-2`

---

### 3.2 Card Styles (Стили карточек)

#### По режимам:

| Режим           | Card className                          | Hover эффект | Border             |
|-----------------|-----------------------------------------|--------------|--------------------|
| **ADMIN_EDIT**  | `transition-all hover:shadow-lg`        | `shadow-lg`  | Нет                |
| **PUBLIC_VIEW** | `transition-all hover:shadow-md`        | `shadow-md`  | Нет                |
| **PARTICIPANT** | `shadow-xl border-l-4 border-l-primary` | `shadow-2xl` | `border-l-4` левый |

#### Дополнительные классы для специальных состояний:

```tsx
// Viewer карточка с gradient header
<CardHeader className="bg-gradient-to-r from-accent/10 to-muted/20">

// Participant карточка при раскрытии
expandedCardClassName="shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary"
```

---

### 3.3 Spacing система

#### Универсальные spacing:

```tsx
// CardContent - всегда
<CardContent className="space-y-4">

// Внутренние секции
<div className="space-y-2">  {/* Для близко связанных элементов */}
<div className="space-y-3">  {/* Для этапов/стадий в Participant картах */}
<div className="space-y-4">  {/* Для независимых секций */}
<div className="space-y-6">  {/* Для крупных блоков в Participant */}

// Отступы между информацией
<div className="grid gap-3">  {/* Для key-value пар */}
<div className="grid gap-4">  {/* Для крупных элементов (статистика) */}

// Padding для информационных блоков
p-3  /* Небольшие инфо-блоки */
p-4  /* Средние блоки */
p-5  /* Крупные, акцентные блоки */
```

---

### 3.4 Typography

#### Заголовки:

```tsx
// Главный заголовок карточки
CardTitle: "text-xl font-semibold text-foreground"

// Подзаголовки секций (H4)
"text-sm font-medium text-foreground"

// Мета-информация (labels)
"text-xs font-medium text-muted-foreground uppercase tracking-wide"
```

#### Текст:

```tsx
// Основной текст
"text-foreground"

// Второстепенный текст
"text-sm text-muted-foreground"

// Очень мелкий текст (labels, hints)
"text-xs text-muted-foreground"

// Крупный акцент (суммы)
"text-lg font-semibold text-foreground"

// Числа/валюта
"font-medium" или "font-semibold"
```

---

### 3.5 Badge (Статусные бэджи)

#### Единая система маппинга статусов:

```tsx
// Функция для определения варианта Badge
const getStatusBadgeVariant = (
  status: string
): 'default' | 'secondary' | 'outline' | 'destructive' => {
  const statusMap: Record<string, 'default' | 'secondary' | 'outline' | 'destructive'> = {
    // Успешные состояния
    COMPLETED: 'default',  // Зеленый фон
    
    // Промежуточные/ожидающие
    WAITING_FOR_SIGNATURE_BY_ADMIN: 'secondary',  // Желтый фон
    WAITING_FOR_SIGNATURE_BY_CUSTOMER: 'secondary',
    AWAITING_MONEY: 'secondary',
    
    // Активные процессы
    IN_PROGRESS: 'outline',  // Синяя обводка
    
    // Новые/неактивные
    NEW: 'outline',  // Серая обводка
    
    // Ошибки
    ERROR: 'destructive',  // Красный фон
    CANCELLED: 'destructive'
  };
  
  return statusMap[status] || 'outline';
};

// Функция для получения читаемой метки
const getStatusLabel = (status: string): string => {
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
```

#### Использование:

```tsx
<Badge variant={getStatusBadgeVariant(status)} className="text-xs">
  {getStatusLabel(status)}
</Badge>
```

---

### 3.6 Информационные блоки

#### Типы фонов по назначению:

```tsx
// 1. Акцентный блок (важная информация, highlight)
"bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-5 border border-primary/10"

// 2. Информационный блок (нейтральная информация)
"bg-muted/30 rounded-lg p-4 border border-border"

// 3. Успешное состояние
"bg-primary/5 rounded-lg p-3 border border-primary/10"

// 4. Предупреждение (если добавим warning цвета)
"bg-warning/5 rounded-lg p-3 border border-warning/10"

// 5. Неактивное состояние
"bg-muted/30 rounded-lg p-3 border border-border/50"
```

#### Иконки в информационных блоках:

```tsx
// Успех
<div className="flex items-center gap-2">
  <CheckCircle className="h-4 w-4 text-primary" />
  <p className="text-sm text-foreground font-medium">Текст</p>
</div>

// Ожидание
<div className="flex items-center gap-2">
  <Clock className="h-4 w-4 text-muted-foreground" />
  <p className="text-sm text-muted-foreground">Текст</p>
</div>

// Загрузка
<div className="flex items-center gap-2">
  <Loader2 className="h-4 w-4 text-primary animate-spin" />
  <p className="text-sm text-foreground">Текст</p>
</div>
```

---

### 3.7 Progress Bar

#### Стандартное использование:

```tsx
<div className="space-y-2">
  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">Прогресс</span>
    <span className="font-medium">{completedCount} из {totalCount}</span>
  </div>
  <Progress value={progressPercent} className="h-2" />
</div>
```

#### Дополнительная информация под прогрессом:

```tsx
<div className="space-y-2">
  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">Прогресс сбора</span>
    <span className="font-medium">{Math.round(progressPercent)}%</span>
  </div>
  <Progress value={progressPercent} className="h-2" />
  <div className="flex items-center justify-between text-xs text-muted-foreground">
    <span>Собрано: {collected.toLocaleString('ru-RU')} ₽</span>
    <span>Цель: {target.toLocaleString('ru-RU')} ₽</span>
  </div>
</div>
```

---

### 3.8 Кнопки

#### Admin кнопки (Edit/Delete):

```tsx
// Edit
<Button 
  variant="ghost" 
  size="icon" 
  onClick={onEdit} 
  className="hover:bg-accent"
>
  <Edit className="h-4 w-4" />
</Button>

// Delete
<Button 
  variant="ghost" 
  size="icon" 
  onClick={onDelete} 
  className="hover:bg-destructive hover:text-destructive-foreground"
>
  <Trash2 className="h-4 w-4" />
</Button>
```

#### Primary кнопки (действия):

```tsx
// Основное действие
<Button className="w-full">
  Подписать документ
</Button>

// С иконкой
<Button className="w-full">
  <Upload className="h-4 w-4 mr-2" />
  Загрузить документ
</Button>

// Loading состояние
<Button disabled={isLoading}>
  {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
  {isLoading ? 'Загрузка...' : 'Подписать'}
</Button>
```

#### Вторичные кнопки:

```tsx
<Button variant="outline">
  Отмена
</Button>
```

---

## 4. Режимы отображения

### 4.1 ADMIN_EDIT режим

#### Назначение:

Администратор настраивает и редактирует дорожную карту до публикации проекта.

#### Основные элементы:

```tsx
<Card className="transition-all hover:shadow-lg">
  <CardHeader>
    <div className="flex items-center justify-between">
      <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
        <span className="text-2xl">{STEP_ICON}</span>
        {step.title}
      </CardTitle>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onEdit} className="hover:bg-accent">
          <Edit className="h-4 w-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onDelete} 
          className="hover:bg-destructive hover:text-destructive-foreground"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  </CardHeader>
  
  <CardContent className="space-y-4">
    {/* Тип этапа */}
    <div className="flex justify-between items-center">
      <span className="text-muted-foreground">Тип:</span>
      <span className="font-medium text-foreground">{STEP_TYPE_LABEL}</span>
    </div>
    
    {/* Специфичная для типа информация */}
    
  </CardContent>
</Card>
```

#### Особенности:

- Hover эффект: `hover:shadow-lg`
- Обязательно кнопки Edit/Delete
- Показывает служебную информацию (типы, ID)
- Может показывать статистику (количество долей, траншей)

---

### 4.2 PUBLIC_VIEW режим

#### Назначение:

Публичный просмотр для незарегистрированных пользователей и тех, кто не участвует в проекте.

#### Основные элементы:

```tsx
<Card className="transition-all hover:shadow-md">
  <CardHeader className="pb-3">
    <div className="flex items-center gap-3">
      <div className="bg-primary/10 rounded-lg p-2">
        <StepIcon className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <CardTitle className="text-xl font-semibold text-foreground">
          {step.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {STEP_TYPE_LABEL}
        </p>
      </div>
    </div>
  </CardHeader>
  
  <CardContent className="space-y-4">
    {/* Публичная информация */}
    
    {/* Прогресс (если применимо) */}
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Прогресс</span>
        <span className="font-medium">{Math.round(progressPercent)}%</span>
      </div>
      <Progress value={progressPercent} className="h-2" />
    </div>
    
  </CardContent>
</Card>
```

#### Особенности:

- Hover эффект: `hover:shadow-md` (меньше чем Admin)
- Иконка в обертке: `bg-primary/10 rounded-lg p-2`
- Подзаголовок с типом этапа
- Только публичная информация (прогресс, суммы)
- CardHeader с `className="pb-3"` для компактности

---

### 4.3 PARTICIPANT_VIEW режим

#### Назначение:

Участник проекта (покупатель или администратор после публикации) с доступом к действиям.

#### Основные элементы (ExpandableCard):

```tsx
<ExpandableCard
  collapseButtonText="Свернуть [название]"
  expandedCardClassName="shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary"
>
  <ExpandableCard.Collapsed>
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="bg-primary/10 rounded-lg p-2 flex-shrink-0">
          <StepIcon className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">
            {title}
          </h4>
          <p className="text-sm text-muted-foreground">
            {subtitle}
          </p>
        </div>
      </div>
      
      <Badge variant={statusVariant} className="flex-shrink-0 shadow-sm">
        {statusLabel}
      </Badge>
    </div>
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    <div className="space-y-6">
      {/* Детальная информация */}
      
      {/* Интерактивные элементы (подписание, оплата) */}
      
    </div>
  </ExpandableCard.Expanded>
</ExpandableCard>
```

#### Особенности:

- Использует ExpandableCard для ленивой загрузки
- Левый border: `border-l-4 border-l-primary`
- Максимальные тени: `shadow-xl hover:shadow-2xl`
- Spacing внутри: `space-y-6` для крупных блоков
- Badge со статусом в collapsed виде
- Интерактивные элементы в expanded виде

---

## 5. Специфичные паттерны для типов этапов

### 5.1 FUNDRAISING (Долевой сбор)

#### Admin режим - специфичные элементы:

```tsx
{/* Прогресс сбора */}
<div className="space-y-2">
  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">Прогресс сбора</span>
    <span className="font-medium">{completedShares} из {totalShares} долей</span>
  </div>
  <Progress value={progressPercent} className="h-2" />
</div>

{/* Сумма */}
<div className="flex justify-between items-center">
  <span className="text-muted-foreground">Собрано / Всего:</span>
  <span className="font-semibold text-foreground">
    {completedAmount.toLocaleString('ru-RU')} / {totalAmount.toLocaleString('ru-RU')} ₽
  </span>
</div>

{/* Статусы долей */}
<div className="pt-3 border-t border-border">
  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
    Статусы долей
  </p>
  <div className="flex flex-wrap gap-2">
    {/* Badge для каждого статуса с количеством */}
  </div>
</div>
```

#### Viewer режим - специфичные элементы:

```tsx
{/* Статистика в grid */}
<div className="grid grid-cols-2 gap-4">
  <div className="space-y-1">
    <p className="text-xs text-muted-foreground uppercase tracking-wide">Собрано</p>
    <p className="text-lg font-semibold text-foreground">
      {collected.toLocaleString('ru-RU')} ₽
    </p>
  </div>
  <div className="space-y-1">
    <p className="text-xs text-muted-foreground uppercase tracking-wide">Цель</p>
    <p className="text-lg font-semibold text-foreground">
      {target.toLocaleString('ru-RU')} ₽
    </p>
  </div>
</div>

{/* Доли */}
<div className="pt-2 border-t border-border">
  <div className="flex items-center justify-between text-sm">
    <div className="flex items-center gap-2 text-muted-foreground">
      <Users className="h-4 w-4" />
      <span>Доли</span>
    </div>
    <span className="font-medium">{sold} из {total} продано</span>
  </div>
</div>
```

#### Participant режим - этапы подписания/оплаты:

```tsx
{/* Информация о доле */}
<div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-5 border border-primary/10">
  <div className="grid gap-3">
    <div className="flex justify-between items-center">
      <span className="text-sm text-muted-foreground">Номер доли</span>
      <span className="font-medium">№{share.publicId}</span>
    </div>
    <div className="flex justify-between items-center">
      <span className="text-sm text-muted-foreground">Стоимость</span>
      <span className="font-semibold text-lg">
        {share.amount?.toLocaleString('ru-RU') ?? 0} ₽
      </span>
    </div>
  </div>
</div>

{/* Этап подписания с индикатором */}
<div className="space-y-3">
  <div className="flex items-center gap-2">
    <div className={`h-2 w-2 rounded-full ${isComplete ? 'bg-primary' : 'bg-muted'}`} />
    <h4 className="text-sm font-semibold text-foreground">1. Подписание договора</h4>
  </div>
  {/* Контент этапа */}
</div>
```

---

### 5.2 LAND_PLOT (Покупка земли)

#### Viewer режим - специфичные элементы:

```tsx
<Card className="shadow-lg border-l-4 border-l-accent">
  <CardHeader className="bg-gradient-to-r from-accent/10 to-muted/20">
    <div className="flex items-center justify-between">
      <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
        <span className="text-2xl">{LAND_PLOT_ICON}</span>
        {step.title}
      </CardTitle>
      <Badge variant="outline" className="bg-accent/10">
        <MapPin className="h-3 w-3 mr-1" />
        Покупка земли
      </Badge>
    </div>
  </CardHeader>
  
  <CardContent className="space-y-4 pt-6">
    {/* Стоимость */}
    <div className="flex justify-between items-center">
      <span className="text-muted-foreground">Стоимость земельного участка:</span>
      <span className="font-semibold text-foreground text-lg">
        {formatCurrency(step.amount)}
      </span>
    </div>
    
    {/* Alert с описанием процесса */}
    <Alert className="bg-muted/50">
      <Info className="h-4 w-4" />
      <AlertDescription className="text-sm">
        <p className="font-medium mb-1">Процесс покупки земли:</p>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
          <li>...</li>
        </ul>
      </AlertDescription>
    </Alert>
  </CardContent>
</Card>
```

**Особенности LandPlot Viewer:**

- Gradient header: `bg-gradient-to-r from-accent/10 to-muted/20`
- Border accent: `border-l-4 border-l-accent`
- Иконка в Badge: `<MapPin className="h-3 w-3 mr-1" />`

#### Participant режим - прогресс подписания:

```tsx
{/* Прогресс подписания (2 шага) */}
<div className="space-y-2">
  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">Прогресс подписания</span>
    <span className="font-medium">{getProgress()}%</span>
  </div>
  <Progress value={getProgress()} className="h-2" />
</div>

{/* От кого ждем действие */}
{waitingFor && (
  <div className="bg-muted/30 rounded-lg p-3 border border-border">
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">Ожидание действия от:</span>
      <span className="font-medium text-foreground">{waitingFor}</span>
    </div>
  </div>
)}
```

---

### 5.3 TRANCHE_GROUP (Группа траншей)

#### Admin режим - список траншей:

```tsx
{/* Список траншей */}
<div className="space-y-2">
  <h4 className="text-sm font-medium text-foreground">
    Транши ({tranches.length})
  </h4>
  
  {tranches.length === 0 ? (
    <p className="text-sm text-muted-foreground italic">
      Транши не добавлены
    </p>
  ) : (
    <div className="grid gap-2">
      {tranches.map((tranche, index) => (
        <div className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-medium text-muted-foreground w-6">
              #{index + 1}
            </span>
            <span className="text-sm font-medium truncate">{tranche.title}</span>
          </div>
          
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-sm text-muted-foreground">
              {tranche.amount.toLocaleString('ru-RU')} ₽
            </span>
            <Badge variant={statusVariant} className="text-xs">
              {statusLabel}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  )}
</div>

{/* Общая сумма */}
<div className="pt-3 border-t border-border">
  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">Общая сумма:</span>
    <span className="font-semibold text-foreground">
      {totalAmount.toLocaleString('ru-RU')} ₽
    </span>
  </div>
</div>
```

#### Participant режим - ExpandableCard для транша:

```tsx
<ExpandableCard collapseButtonText="Свернуть транш">
  <ExpandableCard.Collapsed>
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="bg-primary/10 rounded-lg p-2 flex-shrink-0">
          <Layers className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">
            Транш {orderNumber}: {tranche.title}
          </h4>
          <p className="text-sm text-muted-foreground">
            {tranche.amount.toLocaleString('ru-RU')} ₽
          </p>
        </div>
      </div>
      
      <Badge variant={statusVariant} className="flex-shrink-0 shadow-sm">
        {statusLabel}
      </Badge>
    </div>
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    {/* Детали транша, подписание актов, оплата */}
  </ExpandableCard.Expanded>
</ExpandableCard>
```

---

## 6. Цветовая палитра: Дополнения к DESIGN_SYSTEM_COLORS.md

### 6.1 Обоснование новых цветов

Текущая система цветов покрывает:

- ✅ Primary (зеленый) - основные действия
- ✅ Destructive (красный) - ошибки, удаление
- ✅ Muted - нейтральные элементы
- ✅ Accent - акцентные зоны

Отсутствуют:

- ❌ Warning - промежуточные состояния (ожидание подписи, оплаты)
- ❌ Info - информационные блоки
- ❌ Success - явное обозначение успешного завершения

### 6.2 Предлагаемая палитра

#### Light Theme:

```css
/* globals.css - добавить в :root */

/* Warning - Amber (желто-оранжевый) */
--warning: 38 92% 50%;           /* #F59E0B - Amber 500 */
--warning-foreground: 48 96% 89%; /* #FEF3C7 - Amber 100 */

/* Info - Blue (синий) */
--info: 217 91% 60%;             /* #3B82F6 - Blue 500 */
--info-foreground: 214 100% 97%; /* #DBEAFE - Blue 100 */

/* Success - Green (зеленый, отличный от Primary) */
--success: 142 76% 36%;          /* #16A34A - Green 600 */
--success-foreground: 138 76% 97%; /* #DCFCE7 - Green 100 */
```

#### Dark Theme:

```css
/* globals.css - добавить в .dark */

/* Warning - более яркий Amber для темной темы */
--warning: 38 92% 50%;           /* #F59E0B - Amber 500 */
--warning-foreground: 48 96% 89%; /* #FEF3C7 - Amber 100 */

/* Info - более яркий Blue */
--info: 217 91% 60%;             /* #3B82F6 - Blue 500 */
--info-foreground: 214 100% 97%; /* #DBEAFE - Blue 100 */

/* Success - более яркий Green */
--success: 142 71% 45%;          /* #22C55E - Green 500 */
--success-foreground: 138 76% 97%; /* #DCFCE7 - Green 100 */
```

### 6.3 Использование в компонентах

#### Badge варианты (обновить компонент):

```tsx
// components/ui/badge.tsx
const badgeVariants = cva(
  "...",
  {
    variants: {
      variant: {
        default: "...",
        secondary: "...",
        destructive: "...",
        outline: "...",
        // Добавить:
        warning: "bg-warning text-warning-foreground hover:bg-warning/80",
        info: "bg-info text-info-foreground hover:bg-info/80",
        success: "bg-success text-success-foreground hover:bg-success/80",
      },
    },
  }
);
```

#### Применение в статусах:

| Статус                     | Цвет          | Badge Variant | Hex (Light) |
|----------------------------|---------------|---------------|-------------|
| COMPLETED                  | `success`     | `success`     | `#16A34A`   |
| WAITING_FOR_SIGNATURE_BY_* | `warning`     | `warning`     | `#F59E0B`   |
| AWAITING_MONEY             | `warning`     | `warning`     | `#F59E0B`   |
| IN_PROGRESS                | `info`        | `info`        | `#3B82F6`   |
| NEW                        | `muted`       | `outline`     | `#E8EAED`   |
| ERROR, CANCELLED           | `destructive` | `destructive` | `#DC2626`   |

### 6.4 Обновление DESIGN_SYSTEM_COLORS.md

**Действие для разработчика:**
Добавить секцию "Extended Status Colors" в DESIGN_SYSTEM_COLORS.md после секции "Статусные цвета":

```markdown
### Расширенные статусные цвета

| Токен               | Цвет                                                         | Hex       | Применение                        |
|---------------------|--------------------------------------------------------------|-----------|-----------------------------------|
| **Warning**         | ![#F59E0B](https://via.placeholder.com/15/F59E0B/F59E0B.png) | `#F59E0B` | Ожидание, промежуточные состояния |
| **Info**            | ![#3B82F6](https://via.placeholder.com/15/3B82F6/3B82F6.png) | `#3B82F6` | Информационные блоки              |
| **Success**         | ![#16A34A](https://via.placeholder.com/15/16A34A/16A34A.png) | `#16A34A` | Успешное завершение               |
```

---

## 7. Чеклист для разработчика

### 7.1 Унификация существующих компонентов

#### FundraisingAdminCard

- [ ] ✅ CardTitle использует `text-xl font-semibold text-foreground`
- [ ] ✅ Иконка `text-2xl` в заголовке
- [ ] ✅ Кнопки Edit/Delete с правильными hover классами
- [ ] Унифицировать статусные Badge (использовать общую функцию `getStatusBadgeVariant`)
- [ ] Проверить spacing: `CardContent` - `space-y-4`

#### FundraisingViewerCard

- [ ] **Исправить:** CardTitle должен быть `text-xl` вместо `text-lg`
- [ ] ✅ Иконка в обертке `bg-primary/10 rounded-lg p-2`
- [ ] ✅ CardHeader с `className="pb-3"`
- [ ] ✅ Hover: `hover:shadow-md`

#### FundraisingParticipantCard

- [ ] ✅ Использует ExpandableCard
- [ ] ✅ Gradient блок для информации о доле
- [ ] ✅ Индикаторы этапов (точки `h-2 w-2 rounded-full`)
- [ ] Унифицировать статусные Badge

#### LandPlotViewerCard

- [ ] **Исправить:** CardTitle должен использовать `font-semibold` вместо `font-bold`
- [ ] ✅ Gradient header: `bg-gradient-to-r from-accent/10 to-muted/20`
- [ ] ✅ Border accent: `border-l-4 border-l-accent`
- [ ] ✅ Alert с иконкой Info

#### LandPlotParticipantCard

- [ ] Унифицировать функцию `getShareStatusBadge` (использовать общую)
- [ ] ✅ Прогресс подписания с процентами
- [ ] ✅ Блок "Ожидание действия от"

#### TrancheGroupAdminCard

- [ ] ✅ CardTitle использует `text-xl font-semibold text-foreground`
- [ ] ✅ Список траншей в `bg-muted/30 rounded-md`
- [ ] Унифицировать статусные Badge

#### TrancheGroupParticipantCard

- [ ] ✅ Использует ExpandableCard
- [ ] ✅ Иконка Layers в collapsed виде
- [ ] Унифицировать статусные Badge

#### TrancheGroupViewerCard

- [ ] ✅ Иконка в обертке `bg-primary/10 rounded-lg p-2`
- [ ] ✅ Компактные строки траншей
- [ ] Унифицировать статусные Badge

---

### 7.2 Создание общих утилит

#### Создать файл: `roadmap/core/utils.ts`

```tsx
/**
 * Единая функция для определения варианта Badge по статусу
 */
export const getStatusBadgeVariant = (
  status: string
): 'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success' => {
  const statusMap: Record<string, 'default' | 'secondary' | 'outline' | 'destructive' | 'warning' | 'info' | 'success'> = {
    // Успешные состояния
    COMPLETED: 'success',
    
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
```

---

### 7.3 Обновление цветовой системы

#### Файл: `src/styles/globals.css`

Добавить в секцию `:root`:

```css
/* Extended Status Colors */
--warning: 38 92% 50%;
--warning-foreground: 48 96% 89%;

--info: 217 91% 60%;
--info-foreground: 214 100% 97%;

--success: 142 76% 36%;
--success-foreground: 138 76% 97%;
```

Добавить в секцию `.dark`:

```css
/* Extended Status Colors */
--warning: 38 92% 50%;
--warning-foreground: 48 96% 89%;

--info: 217 91% 60%;
--info-foreground: 214 100% 97%;

--success: 142 71% 45%;
--success-foreground: 138 76% 97%;
```

#### Файл: `components/ui/badge.tsx`

Обновить `badgeVariants`:

```tsx
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        warning: "border-transparent bg-warning text-warning-foreground hover:bg-warning/80",
        info: "border-transparent bg-info text-info-foreground hover:bg-info/80",
        success: "border-transparent bg-success text-success-foreground hover:bg-success/80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);
```

#### Файл: `tailwind.config.mjs`

Добавить в `theme.extend.colors`:

```js
warning: {
  DEFAULT: 'hsl(var(--warning))',
  foreground: 'hsl(var(--warning-foreground))',
},
info: {
  DEFAULT: 'hsl(var(--info))',
  foreground: 'hsl(var(--info-foreground))',
},
success: {
  DEFAULT: 'hsl(var(--success))',
  foreground: 'hsl(var(--success-foreground))',
},
```

---

### 7.4 Обновление документации

#### Файл: `DESIGN_SYSTEM_COLORS.md`

Добавить секцию после "Статусные цвета" в обеих темах:

```markdown
### Расширенные статусные цвета

| Токен               | Цвет                                                         | Hex       | Применение                        |
|---------------------|--------------------------------------------------------------|-----------|-----------------------------------|
| **Warning**         | ![#F59E0B](https://via.placeholder.com/15/F59E0B/F59E0B.png) | `#F59E0B` | Ожидание, промежуточные состояния |
| **Info**            | ![#3B82F6](https://via.placeholder.com/15/3B82F6/3B82F6.png) | `#3B82F6` | Информационные блоки              |
| **Success**         | ![#16A34A](https://via.placeholder.com/15/16A34A/16A34A.png) | `#16A34A` | Успешное завершение               |
```

---

