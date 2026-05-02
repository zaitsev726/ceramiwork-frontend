# 🚀 Quick Reference: Roadmap UI Patterns

> Быстрая шпаргалка с примерами кода для разработки дорожной карты

---

## 📦 Card Header (Универсальный заголовок)

```tsx
<CardHeader>
  <div className="flex items-center justify-between">
    <CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
      <span className="text-2xl">{STEP_ICON}</span>
      {step.title}
    </CardTitle>
    {/* Admin: кнопки | Viewer: Badge | Participant: в ExpandableCard */}
  </div>
</CardHeader>
```

---

## 🎨 Card Styles по режимам

### Admin (ADMIN_EDIT)

```tsx
<Card className="transition-all hover:shadow-lg">
  {/* Содержимое + кнопки Edit/Delete */}
</Card>
```

### Viewer (PUBLIC_VIEW)

```tsx
<Card className="transition-all hover:shadow-md">
  <CardHeader className="pb-3">
    <div className="flex items-center gap-3">
      <div className="bg-primary/10 rounded-lg p-2">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <CardTitle className="text-xl font-semibold text-foreground">
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  </CardHeader>
</Card>
```

### Participant (PARTICIPANT_VIEW)

```tsx
<ExpandableCard
  collapseButtonText="Свернуть"
  expandedCardClassName="shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary"
>
  <ExpandableCard.Collapsed>
    {/* Компактный вид с Badge статуса */}
  </ExpandableCard.Collapsed>
  
  <ExpandableCard.Expanded>
    <div className="space-y-6">
      {/* Детальная информация */}
    </div>
  </ExpandableCard.Expanded>
</ExpandableCard>
```

---

## 🏷️ Статусные Badge

### Использование общих утилит

```tsx
import { getStatusBadgeVariant, getStatusLabel } from '../../core/utils';

<Badge variant={getStatusBadgeVariant(status)} className="text-xs">
  {getStatusLabel(status)}
</Badge>
```

### Варианты Badge

| Статус      | Variant       | Цвет               |
|-------------|---------------|--------------------|
| COMPLETED   | `success`     | 🟢 Зеленый         |
| WAITING_*   | `warning`     | 🟡 Желто-оранжевый |
| IN_PROGRESS | `info`        | 🔵 Синий           |
| NEW         | `outline`     | ⚪ Серый            |
| ERROR       | `destructive` | 🔴 Красный         |

---

## 📊 Progress Bar

```tsx
<div className="space-y-2">
  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">Прогресс</span>
    <span className="font-medium">{completed} из {total}</span>
  </div>
  <Progress value={progressPercent} className="h-2" />
</div>
```

---

## 💰 Форматирование валюты

```tsx
import { formatCurrency } from '../../core/utils';

<span className="font-semibold text-foreground">
  {formatCurrency(amount)}
</span>
```

---

## 📦 Информационные блоки

### Акцентный блок (важная информация)

```tsx
<div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-5 border border-primary/10">
  <div className="grid gap-3">
    <div className="flex justify-between items-center">
      <span className="text-sm text-muted-foreground">Ключ</span>
      <span className="font-medium">Значение</span>
    </div>
  </div>
</div>
```

### Нейтральный блок

```tsx
<div className="bg-muted/30 rounded-lg p-4 border border-border">
  {/* Содержимое */}
</div>
```

### Успешное состояние

```tsx
<div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
  <div className="flex items-center gap-2">
    <CheckCircle className="h-4 w-4 text-primary" />
    <p className="text-sm text-foreground font-medium">
      Операция завершена
    </p>
  </div>
</div>
```

### Ожидание

```tsx
<div className="bg-muted/30 rounded-lg p-3 border border-border/50">
  <div className="flex items-center gap-2">
    <Clock className="h-4 w-4 text-muted-foreground" />
    <p className="text-sm text-muted-foreground">
      Ожидание действия
    </p>
  </div>
</div>
```

---

## 🔘 Кнопки

### Admin кнопки

```tsx
{/* Edit */}
<Button 
  variant="ghost" 
  size="icon" 
  onClick={onEdit} 
  className="hover:bg-accent"
>
  <Edit className="h-4 w-4" />
</Button>

{/* Delete */}
<Button 
  variant="ghost" 
  size="icon" 
  onClick={onDelete} 
  className="hover:bg-destructive hover:text-destructive-foreground"
>
  <Trash2 className="h-4 w-4" />
</Button>
```

### Primary действие

```tsx
<Button className="w-full">
  Подписать документ
</Button>

{/* С иконкой */}
<Button className="w-full">
  <Upload className="h-4 w-4 mr-2" />
  Загрузить
</Button>

{/* Loading */}
<Button disabled={isLoading}>
  {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
  {isLoading ? 'Загрузка...' : 'Отправить'}
</Button>
```

---

## 📐 Spacing система

```tsx
<CardContent className="space-y-4">        {/* Всегда в CardContent */}
  
  <div className="space-y-2">              {/* Близко связанные элементы */}
    {/* Элементы тесно связаны логически */}
  </div>
  
  <div className="space-y-3">              {/* Этапы/стадии */}
    {/* Последовательные шаги процесса */}
  </div>
  
  <div className="space-y-4">              {/* Независимые секции */}
    {/* Отдельные смысловые блоки */}
  </div>
  
  <div className="space-y-6">              {/* Крупные блоки в Participant */}
    {/* Основные разделы в развернутом виде */}
  </div>
  
</CardContent>
```

---

## 🎭 Typography

```tsx
{/* Главный заголовок */}
<CardTitle className="text-xl font-semibold text-foreground">

{/* Подзаголовок секции */}
<h4 className="text-sm font-medium text-foreground">

{/* Метка (label) */}
<p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">

{/* Основной текст */}
<p className="text-foreground">

{/* Второстепенный текст */}
<span className="text-sm text-muted-foreground">

{/* Очень мелкий текст */}
<span className="text-xs text-muted-foreground">

{/* Крупный акцент (суммы) */}
<span className="text-lg font-semibold text-foreground">
```

---

## 📋 Список траншей (Admin)

```tsx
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
        <div 
          key={tranche.id} 
          className="flex items-center justify-between p-2 bg-muted/30 rounded-md"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-medium text-muted-foreground w-6">
              #{index + 1}
            </span>
            <span className="text-sm font-medium truncate">
              {tranche.title}
            </span>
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
```

---

## 🎯 Индикаторы этапов (Participant)

```tsx
<div className="space-y-3">
  <div className="flex items-center gap-2">
    <div className={`h-2 w-2 rounded-full ${isComplete ? 'bg-primary' : 'bg-muted'}`} />
    <h4 className="text-sm font-semibold text-foreground">
      1. Название этапа
    </h4>
  </div>
  
  {/* Содержимое этапа */}
</div>
```

---

## 🔗 Импорты

```tsx
// UI компоненты
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alerts';

// Иконки
import { 
  Edit, Trash2, DollarSign, Layers, MapPin, 
  CheckCircle, Clock, Loader2, Info, Upload 
} from 'lucide-react';

// Общие утилиты
import { 
  getStatusBadgeVariant, 
  getStatusLabel, 
  formatCurrency 
} from '../../core/utils';

// Shared компоненты
import { ExpandableCard } from '../../shared/ExpandableCard';
import { DocumentSigner } from '../../shared/DocumentSigner';
import { MoneyTransfer } from '../../shared/MoneyTransfer';
```

---

**Для полной документации см.:** [/docs/ux/roadmap-ui-guidelines.md](../../../../docs/ux/roadmap-ui-guidelines.md)
