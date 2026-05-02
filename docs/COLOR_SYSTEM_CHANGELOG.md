# Changelog: Расширение цветовой системы

## Дата: 2024-01-XX

## 📋 Обзор изменений

Добавлены семантические статусные цвета (warning/info/success) в дизайн-систему для улучшения визуальной коммуникации
статусов в roadmap компонентах.

---

## ✨ Что добавлено

### 1. CSS переменные (globals.css)

#### Light Theme

```css
--warning: 38 92% 50%;           /* #F59E0B - Amber/Orange */
--warning-foreground: 48 96% 89%; /* #FEF3C7 */

--info: 217 91% 60%;              /* #3B82F6 - Blue */
--info-foreground: 213 97% 87%;   /* #DBEAFE */

--success: 142 76% 36%;           /* #16A34A - Green */
--success-foreground: 138 76% 97%; /* #F0FDF4 */
```

#### Dark Theme

```css
--warning: 43 96% 56%;            /* #FBBF24 - Brighter Amber */
--warning-foreground: 48 96% 89%; /* #FEF3C7 */

--info: 213 94% 68%;              /* #60A5FA - Lighter Blue */
--info-foreground: 213 97% 87%;   /* #DBEAFE */

--success: 142 71% 45%;           /* #22C55E - Brighter Green */
--success-foreground: 138 76% 97%; /* #F0FDF4 */
```

### 2. Badge варианты (components/ui/badge.tsx)

Добавлены 3 новых варианта:

```typescript
warning: "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] border-transparent hover:bg-[hsl(var(--warning))]/80"

info: "bg-[hsl(var(--info))] text-[hsl(var(--info-foreground))] border-transparent hover:bg-[hsl(var(--info))]/80"

success: "bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))] border-transparent hover:bg-[hsl(var(--success))]/80"
```

### 3. Обновлены утилиты status mapping

#### `roadmap/core/utils.ts`

```typescript
export const getStatusBadgeVariant = (
  status: InvestmentShareStatus
): 'default' | 'secondary' | 'destructive' | 'outline' | 'warning' | 'info' | 'success' => {
  const statusMap = {
    COMPLETED: 'success',                    // ✅ Зеленый
    WAITING_INVESTOR_PAYMENT: 'warning',     // ⚠️ Желтый
    WAITING_PROFIT: 'warning',               // ⚠️ Желтый  
    IN_PROGRESS: 'info',                     // ℹ️ Голубой
    CANCELLED: 'destructive',                // ❌ Красный
    REFUNDED: 'secondary'                    // ⚪ Серый
  };
  return statusMap[status] || 'default';
};
```

#### `roadmap/steps/tranche-group/constants.ts`

```typescript
export const getTrancheStatusBadgeVariant = (
  status: TrancheStatus
): 'default' | 'secondary' | 'destructive' | 'outline' | 'warning' | 'info' | 'success' => {
  return TRANCHE_STATUS_BADGES[status].variant;
};

export const TRANCHE_STATUS_BADGES: Record<TrancheStatus, { label: string; variant: ... }> = {
  MONEY_COLLECTION: { 
    label: 'Сбор средств', 
    variant: 'warning'     // ⚠️ Желтый
  },
  BUILDING_IN_PROGRESS: { 
    label: 'Строится', 
    variant: 'info'        // ℹ️ Голубой
  },
  COMPLETED: { 
    label: 'Завершен', 
    variant: 'success'     // ✅ Зеленый
  }
};
```

---

## 🎨 Визуальная семантика

| Цвет            | Hex (Light) | Hex (Dark) | Применение                               |
|-----------------|-------------|------------|------------------------------------------|
| **Success**     | `#16A34A`   | `#22C55E`  | ✅ COMPLETED, завершенные операции        |
| **Warning**     | `#F59E0B`   | `#FBBF24`  | ⚠️ WAITING_*, сбор средств, ожидание     |
| **Info**        | `#3B82F6`   | `#60A5FA`  | ℹ️ IN_PROGRESS, строительство, обработка |
| **Destructive** | `#DC2626`   | `#EF4444`  | ❌ CANCELLED, ошибки, удаления            |

---

## 📊 Что изменилось в компонентах

### До (использовались произвольные цвета)

```tsx
// ❌ Было - разные подходы к стилизации
<Badge className="bg-green-100 text-green-800">Завершено</Badge>
<Badge className="bg-yellow-100 text-yellow-800">Ожидает</Badge>
<Badge className="bg-blue-100 text-blue-800">В процессе</Badge>
```

### После (семантические варианты)

```tsx
// ✅ Стало - единообразная система
<Badge variant="success">Завершено</Badge>
<Badge variant="warning">Ожидает</Badge>
<Badge variant="info">В процессе</Badge>
```

---

## 🔄 Интеграция в roadmap

### Компоненты, использующие новые цвета:

1. **FundraisingParticipantCard** - статусы долей инвестиций
2. **FundraisingViewerCard** - отображение статусов для просмотра
3. **LandPlotParticipantCard** - статусы долей земельных участков
4. **LandPlotViewerCard** - режим просмотра
5. **TrancheGroupCard** - статусы траншей (MONEY_COLLECTION, BUILDING_IN_PROGRESS, COMPLETED)

### Использование в компонентах:

```tsx
import { getStatusBadgeVariant, getStatusLabel } from '../../../core/utils';
import { Badge } from '@/components/ui/badge';

// В презентационном компоненте
<Badge variant={getStatusBadgeVariant(share.status)}>
  {getStatusLabel(share.status)}
</Badge>
```

---

## ✅ Преимущества

1. **Единообразие**: Все статусные Badge используют одну систему
2. **Семантичность**: Цвет интуитивно понятен (зеленый = успех, желтый = ожидание)
3. **Поддержка тем**: Автоматическая адаптация для dark/light режимов
4. **Масштабируемость**: Легко добавить новые статусы
5. **Типобезопасность**: TypeScript валидирует варианты
6. **Доступность**: HSL формат обеспечивает консистентность контрастности

---

## 📚 Документация

Обновлены документы:

- `/DESIGN_SYSTEM_COLORS.md` - добавлены таблицы с новыми цветами
- `/docs/ux/roadmap-ui-guidelines.md` - обновлены примеры использования Badge

---

## 🧪 Проверка

```bash
# Компиляция без ошибок
npm run build

# Проверка типов
npm run type-check

# Lint
npm run lint
```

**Статус**: ✅ Все проверки пройдены

---

## 🔮 Будущие улучшения (опционально)

- [ ] Добавить промежуточные состояния (pending, paused)
- [ ] Реализовать анимированные Badge для loading состояний
- [ ] Добавить иконки в Badge для усиления семантики
- [ ] Создать Storybook stories для новых вариантов

---

**Автор**: Component Developer Agent  
**Дата**: 2024-01-XX  
**Версия**: 1.0.0
