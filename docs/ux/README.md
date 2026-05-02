# 🎨 UX/UI Guidelines для Дорожной карты

## Быстрая навигация

### 📚 Документы:

1. **[roadmap-ui-guidelines.md](./roadmap-ui-guidelines.md)** - Основной гайдлайн
    - Анализ текущего состояния
    - UI Kit: универсальные компоненты
    - Режимы отображения (Admin/Participant/Viewer)
    - Специфичные паттерны для типов этапов
    - Цветовая палитра

2. **[roadmap-ui-guidelines-appendix.md](./roadmap-ui-guidelines-appendix.md)** - Дополнение
    - Замечания по качеству дизайна
    - Финальный чеклист перед внедрением
    - Резюме

---

## 🎯 Ключевые принципы

### Заголовки карточек

```tsx
<CardTitle className="text-xl font-semibold text-foreground flex items-center gap-2">
  <span className="text-2xl">{STEP_ICON}</span>
  {step.title}
</CardTitle>
```

### Card стили по режимам

| Режим           | className                               | Hover        |
|-----------------|-----------------------------------------|--------------|
| **ADMIN_EDIT**  | `transition-all hover:shadow-lg`        | `shadow-lg`  |
| **PUBLIC_VIEW** | `transition-all hover:shadow-md`        | `shadow-md`  |
| **PARTICIPANT** | `shadow-xl border-l-4 border-l-primary` | `shadow-2xl` |

### Статусные цвета (НОВЫЕ)

| Статус      | Цвет        | Hex       | Badge Variant |
|-------------|-------------|-----------|---------------|
| COMPLETED   | Success     | `#16A34A` | `success`     |
| WAITING_*   | Warning     | `#F59E0B` | `warning`     |
| IN_PROGRESS | Info        | `#3B82F6` | `info`        |
| ERROR       | Destructive | `#DC2626` | `destructive` |

---

## ⚡ Quick Start для разработчика

### 1. Обновить цветовую систему

```css
/* globals.css - добавить в :root и .dark */
--warning: 38 92% 50%;
--warning-foreground: 48 96% 89%;
--info: 217 91% 60%;
--info-foreground: 214 100% 97%;
--success: 142 76% 36%;
--success-foreground: 138 76% 97%;
```

### 2. Создать общие утилиты

Файл: `roadmap/core/utils.ts`

```tsx
export const getStatusBadgeVariant = (status: string) => { /* ... */ };
export const getStatusLabel = (status: string) => { /* ... */ };
export const formatCurrency = (amount?: number) => { /* ... */ };
```

### 3. Исправить критические несоответствия

- [ ] `FundraisingViewerCard`: `text-lg` → `text-xl`
- [ ] `LandPlotViewerCard`: `font-bold` → `font-semibold`
- [ ] Все карточки: использовать общие функции из `utils.ts`

---

## 🔧 Spacing система

```tsx
<CardContent className="space-y-4">      {/* Всегда */}
  <div className="space-y-2">            {/* Близко связанные элементы */}
  <div className="space-y-3">            {/* Этапы/стадии */}
  <div className="space-y-4">            {/* Независимые секции */}
  <div className="space-y-6">            {/* Крупные блоки */}
</CardContent>
```

---

## 📊 Информационные блоки

```tsx
// Акцентный блок
"bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-5 border border-primary/10"

// Нейтральный блок
"bg-muted/30 rounded-lg p-4 border border-border"

// Успешное состояние
"bg-primary/5 rounded-lg p-3 border border-primary/10"
```

---

## 📝 Чеклист задач

- [ ] Обновить `globals.css` с новыми цветами
- [ ] Обновить `tailwind.config.mjs`
- [ ] Обновить `components/ui/badge.tsx` с новыми вариантами
- [ ] Создать `roadmap/core/utils.ts`
- [ ] Унифицировать все *Card компоненты
- [ ] Обновить `DESIGN_SYSTEM_COLORS.md`
- [ ] Протестировать Dark mode

---

**Статус:** ✅ Ready for Development  
**Последнее обновление:** 30 ноября 2025
