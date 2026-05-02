# Премиальный Toaster - Документация

## 🎨 Обзор

Премиальная система уведомлений для ИнвестПро, построенная на базе `sonner` с полной интеграцией в дизайн-систему
приложения.

### Ключевые особенности:

- ✅ **Автоматическое определение темы** (light/dark)
- ✅ **Премиальные стили** с тенями и backdrop blur
- ✅ **Системные цвета** из globals.css
- ✅ **Rich colors** для типов уведомлений
- ✅ **Акцентные границы** для визуальной иерархии
- ✅ **Плавные анимации** (duration-300)
- ✅ **Hover-эффекты** на кнопках

---

## 🎯 Реализованные улучшения

### 1. Автоматическое определение темы

**Проблема:** Исходный компонент использовал `next-themes`, которого нет в проекте.

**Решение:** Реализован MutationObserver для отслеживания класса `.dark`:

```tsx
useEffect(() => {
  const checkTheme = () => {
    const isDark = document.documentElement.classList.contains('dark')
    setTheme(isDark ? 'dark' : 'light')
  }

  checkTheme()

  const observer = new MutationObserver(checkTheme)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })

  return () => observer.disconnect()
}, [])
```

### 2. Премиальные стили toast

**До:**

```tsx
"group-[.toaster]:bg-background group-[.toaster]:shadow-lg"
```

**После:**

```tsx
"group-[.toaster]:bg-card/95 group-[.toaster]:backdrop-blur-sm group-[.toaster]:shadow-xl group-[.toaster]:rounded-xl"
```

**Улучшения:**

- `bg-card/95` - полупрозрачный фон (95% непрозрачности)
- `backdrop-blur-sm` - эффект размытия для глубины
- `shadow-xl` - более выраженная тень
- `rounded-xl` - скругленные углы (14px из --radius)

### 3. Типизированные уведомления с акцентами

Каждый тип уведомления имеет акцентную границу слева:

#### Success (Успех)

```tsx
"group-[.toast]:border-l-4 group-[.toast]:border-l-primary group-[.toast]:bg-primary/5"
```

- Зеленая граница слева (--primary: #89A51E)
- Светло-зеленый фон (5% прозрачности)

#### Error (Ошибка)

```tsx
"group-[.toast]:border-l-4 group-[.toast]:border-l-destructive group-[.toast]:bg-destructive/5"
```

- Красная граница слева (--destructive: #E24B4B)
- Светло-красный фон (5% прозрачности)

#### Warning (Предупреждение)

```tsx
"group-[.toast]:border-l-4 group-[.toast]:border-l-[#F59E0B] group-[.toast]:bg-[#F59E0B]/5"
```

- Оранжевая граница слева
- Светло-оранжевый фон

#### Info (Информация)

```tsx
"group-[.toast]:border-l-4 group-[.toast]:border-l-[#3B82F6] group-[.toast]:bg-[#3B82F6]/5"
```

- Синяя граница слева
- Светло-синий фон

### 4. Премиальные кнопки

#### Action Button (Основная кнопка):

```tsx
"group-[.toast]:bg-primary group-[.toast]:text-primary-foreground 
 group-[.toast]:hover:bg-primary/90 
 group-[.toast]:transition-all group-[.toast]:duration-300 
 group-[.toast]:shadow-lg group-[.toast]:rounded-lg"
```

**Особенности:**

- Системный primary цвет
- Hover-эффект с затемнением (90%)
- Плавный переход (300ms)
- Тень для глубины
- Скругленные углы

#### Cancel Button (Кнопка отмены):

```tsx
"group-[.toast]:bg-muted group-[.toast]:text-muted-foreground 
 group-[.toast]:hover:bg-muted/80 
 group-[.toast]:transition-all group-[.toast]:duration-300 
 group-[.toast]:rounded-lg"
```

#### Close Button (Кнопка закрытия):

```tsx
"group-[.toast]:bg-card group-[.toast]:text-muted-foreground 
 group-[.toast]:border group-[.toast]:border-border 
 group-[.toast]:hover:bg-muted 
 group-[.toast]:transition-all group-[.toast]:duration-300"
```

### 5. CSS Override для точного контроля цветов

**ВАЖНО:** Для гарантированного использования системных цветов добавлены CSS переменные в `globals.css`:

```css
/* Sonner Toast Overrides - Premium Design with System Theme */
[data-sonner-toast] {
    background-color: hsl(var(--card)) !important;
    border-color: hsl(var(--border)) !important;
    color: hsl(var(--foreground)) !important;
}

[data-sonner-toast][data-type="success"] {
    border-left: 4px solid hsl(var(--primary)) !important;
    background: linear-gradient(to right, hsl(var(--primary) / 0.05), hsl(var(--card))) !important;
}

[data-sonner-toast][data-type="success"] [data-icon] {
    color: hsl(var(--primary)) !important;
}

[data-sonner-toast][data-type="error"] {
    border-left: 4px solid hsl(var(--destructive)) !important;
    background: linear-gradient(to right, hsl(var(--destructive) / 0.05), hsl(var(--card))) !important;
}

[data-sonner-toast][data-type="error"] [data-icon] {
    color: hsl(var(--destructive)) !important;
}
```

**Почему это важно:**

- ❌ `richColors` prop использует встроенные цвета sonner (#008A2E для success)
- ✅ CSS override с `!important` гарантирует использование системных цветов
- ✅ `hsl(var(--primary))` → #89A51E (светлая) / #9CCF33 (темная тема)

### 6. Оптимальные настройки в App.tsx

```tsx
<Toaster 
  position="top-right"        // Позиция: правый верхний угол
  expand={false}              // Не расширять на весь экран
  closeButton                 // Кнопка закрытия
  duration={4000}             // 4 секунды показа
  visibleToasts={5}           // Максимум 5 видимых toast одновременно
  gap={12}                    // 12px между toast (3 rem)
  offset={16}                 // 16px отступ от края (4 rem)
/>
```

**⚠️ ВАЖНО:** НЕ используй `richColors` prop - он переопределяет системные цвета!

---

## 🎨 Визуальная иерархия

### Цветовая схема (Light Mode):

| Элемент       | Цвет                    | Значение                      |
|---------------|-------------------------|-------------------------------|
| **Фон toast** | `bg-card/95`            | #FFFFFF с 95% непрозрачностью |
| **Текст**     | `text-foreground`       | #22252A (темный)              |
| **Описание**  | `text-muted-foreground` | #8A8F95 (приглушенный)        |
| **Граница**   | `border-border`         | rgba(34,37,42,0.06)           |
| **Success**   | `border-l-primary`      | #89A51E (зеленый)             |
| **Error**     | `border-l-destructive`  | #E24B4B (красный)             |

### Цветовая схема (Dark Mode):

| Элемент       | Цвет                    | Значение                      |
|---------------|-------------------------|-------------------------------|
| **Фон toast** | `bg-card/95`            | #111318 с 95% непрозрачностью |
| **Текст**     | `text-foreground`       | #F6F7F8 (светлый)             |
| **Описание**  | `text-muted-foreground` | #9AA0A6 (приглушенный)        |
| **Граница**   | `border-border`         | rgba(255,255,255,0.06)        |
| **Success**   | `border-l-primary`      | #9CCF33 (светло-зеленый)      |
| **Error**     | `border-l-destructive`  | #FF6B6B (светло-красный)      |

---

## 📐 Размеры и отступы

```css
/* Toast card */
padding: 16px;              /* p-4 */
gap: 12px;                  /* gap-3 */
border-radius: 0.875rem;    /* rounded-xl (14px) */

/* Между toast */
gap: 12px;                  /* 3 rem */
offset: 16px;               /* 4 rem от края экрана */

/* Кнопки */
padding: 8px 16px;          /* px-4 py-2 */
border-radius: 0.5rem;      /* rounded-lg (8px) */

/* Иконки */
size: 20px;                 /* h-5 w-5 */
```

---

## 🎭 Примеры использования

### 1. Success (через useActionWithToast):

```tsx
const action = useActionWithToast(mutation, state, {
  successMessage: 'Проект успешно сохранен',
});

await action.execute(data);
```

**Результат:**

- ✅ Зеленая граница слева
- ✅ Светло-зеленый фон
- ✅ Иконка галочки (зеленая)
- ✅ Текст: "Проект успешно сохранен"

### 2. Error (автоматическое извлечение):

```tsx
const action = useActionWithToast(mutation, state, {
  errorMessage: 'Не удалось сохранить проект',
});

// При ошибке 404:
await action.execute(data); // Бросит ошибку
```

**Результат:**

- ❌ Красная граница слева
- ❌ Светло-красный фон
- ❌ Иконка крестика (красная)
- ❌ Текст: "Ресурс не найден." (автоматически)

### 3. Warning (напрямую через toast):

```tsx
import { toast } from 'sonner';

toast.warning('Данные могут быть устаревшими', {
  description: 'Обновите страницу для актуальной информации',
  action: {
    label: 'Обновить',
    onClick: () => window.location.reload()
  }
});
```

**Результат:**

- ⚠️ Оранжевая граница слева
- ⚠️ Светло-оранжевый фон
- ⚠️ Иконка предупреждения (оранжевая)
- ⚠️ Текст + описание + кнопка действия

### 4. Info:

```tsx
toast.info('Новая версия доступна', {
  description: 'Обновите приложение для получения новых функций'
});
```

### 5. Custom (с кнопкой отмены):

```tsx
toast('Удалить проект?', {
  description: 'Это действие нельзя отменить',
  action: {
    label: 'Удалить',
    onClick: () => deleteProject()
  },
  cancel: {
    label: 'Отмена',
    onClick: () => console.log('Отменено')
  }
});
```

---

## 🔧 Кастомизация

### Изменение позиции:

```tsx
<Toaster position="bottom-center" />
// Опции: top-left, top-center, top-right, bottom-left, bottom-center, bottom-right
```

### Изменение длительности:

```tsx
<Toaster duration={5000} />  // 5 секунд
```

### Изменение максимального количества:

```tsx
<Toaster visibleToasts={3} />  // Максимум 3 одновременно
```

### Отключение rich colors:

```tsx
<Toaster richColors={false} />  // Без цветных иконок
```

---

## 🎯 Best Practices

### 1. Используйте подходящие типы:

```tsx
// ✅ Success - для успешных операций
toast.success('Данные сохранены');

// ✅ Error - для ошибок
toast.error('Не удалось загрузить данные');

// ✅ Warning - для предупреждений
toast.warning('Сессия истекает через 5 минут');

// ✅ Info - для информационных сообщений
toast.info('Обновление доступно');
```

### 2. Добавляйте описания для контекста:

```tsx
// ❌ Плохо - мало информации
toast.success('Готово');

// ✅ Хорошо - понятно что произошло
toast.success('Проект опубликован', {
  description: 'Инвесторы теперь могут увидеть проект'
});
```

### 3. Используйте action buttons разумно:

```tsx
// ✅ Хорошо - полезное действие
toast.success('Файл загружен', {
  action: {
    label: 'Открыть',
    onClick: () => window.open(fileUrl)
  }
});

// ❌ Плохо - бесполезная кнопка
toast.success('Сохранено', {
  action: {
    label: 'OK',
    onClick: () => {} // Ничего не делает
  }
});
```

### 4. Используйте с useActionWithToast:

```tsx
// ✅ Лучший подход - автоматические уведомления
const action = useActionWithToast(mutation, state, {
  successMessage: 'Сохранено',
  errorMessage: 'Ошибка'
});

await action.execute(data);
```

---

## 🐛 Troubleshooting

**Проблема:** Toast не появляются  
**Решение:** Убедитесь, что `<Toaster />` добавлен в `App.tsx` внутри `<Provider>`

**Проблема:** Тема не переключается  
**Решение:** Проверьте, что класс `.dark` добавляется на `document.documentElement` при смене темы

**Проблема:** Стили не применяются  
**Решение:** Убедитесь, что `globals.css` импортирован в `App.tsx`

**Проблема:** Слишком много toast одновременно  
**Решение:** Уменьшите `visibleToasts` в настройках Toaster

---

## 🎨 Сравнение: До vs После

### До (стандартный shadcn):

```tsx
// Простой toast без стилизации
toast:
  "bg-background text-foreground shadow-lg"
```

**Проблемы:**

- ❌ Плоский дизайн
- ❌ Нет акцентов
- ❌ Не адаптирован под тему
- ❌ Нет глубины

### После (премиум ИнвестПро):

```tsx
toast:
  "bg-card/95 backdrop-blur-sm text-foreground 
   border border-border shadow-xl rounded-xl
   border-l-4 border-l-primary bg-primary/5"
```

**Преимущества:**

- ✅ Backdrop blur для глубины
- ✅ Акцентная граница по типу
- ✅ Полная интеграция с темой
- ✅ Премиальные тени и скругления
- ✅ Hover-эффекты на кнопках
- ✅ Плавные анимации

---

## 📦 Зависимости

- **sonner** - библиотека уведомлений
- **React hooks** - `useEffect`, `useState`
- **Tailwind CSS** - для стилизации
- **globals.css** - системная тема

---

## 🚀 Будущие улучшения

1. **Progress toast** - с прогресс-баром для длительных операций
2. **Promise toast** - автоматические уведомления для промисов
3. **Custom icons** - кастомные иконки lucide-react
4. **Sound effects** - звуковые уведомления (опционально)
5. **Swipe to dismiss** - свайп для закрытия на мобильных

---

## 📝 Changelog

**v1.0 (14.10.2025)**

- ✅ Автоматическое определение темы через MutationObserver
- ✅ Премиальные стили с backdrop blur и shadow-xl
- ✅ Акцентные границы для типов уведомлений
- ✅ Hover-эффекты на кнопках
- ✅ Оптимальные настройки по умолчанию
- ✅ Полная интеграция с системной темой ИнвестПро
