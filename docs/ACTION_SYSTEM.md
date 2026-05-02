# Система уведомлений и действий с загрузкой

## 🎯 Обзор

Переиспользуемая система для обработки действий (мутаций RTK Query) с автоматическими уведомлениями об успехе/ошибке и
премиальным UI.

### Компоненты системы:

1. **`useActionWithToast`** - хук для обработки мутаций с уведомлениями
2. **`ActionButton`** - премиальная кнопка с индикатором загрузки
3. **`Toaster`** (sonner) - премиальная система уведомлений с автоматическим определением темы

### 🎨 Дизайн премиум-класса:

- **Backdrop blur** - эффект размытия фона для глубины
- **Цветные акцентные границы** - визуальная иерархия по типу уведомления (зеленый для успеха, красный для ошибки)
- **Анимации** - плавные переходы и hover-эффекты
- **Автоматическая тема** - синхронизация с light/dark режимом приложения
- **Тени** - shadow-xl для эффекта приподнятости

> 📖 Подробнее о премиальных уведомлениях: см. [TOASTER.md](./TOASTER.md)

---

## 📦 Установка

Компоненты уже добавлены в проект:

- ✅ `/src/hooks/useActionWithToast.ts`
- ✅ `/src/components/ui/custom/ActionButton.tsx`
- ✅ `/src/components/ui/sonner.tsx`
- ✅ `<Toaster />` добавлен в `App.tsx`

---

## 🚀 Использование

### Базовый пример (форма)

```tsx
import { useActionWithToast } from '@/hooks/useActionWithToast';
import { ActionButton } from '@/components/ui/custom/ActionButton';
import { Save } from 'lucide-react';

const MyForm: FC<{ projectId: string }> = ({ projectId }) => {
  const form = useForm<FormValues>({...});
  
  // 1. Получаем мутацию и её состояние
  const [updateProject, updateState] = useUpdateProjectMutation();
  
  // 2. Оборачиваем в useActionWithToast
  const saveAction = useActionWithToast(
    updateProject,
    updateState,
    {
      successMessage: 'Проект успешно сохранен',
      errorMessage: 'Не удалось сохранить проект',
      onSuccess: () => {
        // Сбрасываем форму после успеха
        form.reset(form.getValues(), {
          keepValues: true,
          keepDirty: false
        });
      }
    }
  );
  
  // 3. Используем в обработчике
  const onSubmit = async (data: FormValues) => {
    await saveAction.execute({ projectId, body: data });
  };
  
  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Поля формы */}
      
      {/* 4. Используем ActionButton */}
      <ActionButton
        type="submit"
        disabled={!form.formState.isValid || !form.formState.isDirty}
        isLoading={saveAction.isLoading}
        loadingText="Сохранение..."
        icon={<Save className="h-4 w-4" />}
      >
        Сохранить
      </ActionButton>
    </form>
  );
};
```

---

### Пример с простой кнопкой (без формы)

```tsx
import { useActionWithToast } from '@/hooks/useActionWithToast';
import { ActionButton } from '@/components/ui/custom/ActionButton';
import { Trash2 } from 'lucide-react';

const DeleteButton: FC<{ itemId: string }> = ({ itemId }) => {
  const [deleteItem, deleteState] = useDeleteItemMutation();
  
  const deleteAction = useActionWithToast(
    deleteItem,
    deleteState,
    {
      successMessage: 'Элемент успешно удален',
      errorMessage: 'Не удалось удалить элемент'
    }
  );
  
  const handleDelete = async () => {
    if (confirm('Удалить элемент?')) {
      await deleteAction.execute(itemId);
    }
  };
  
  return (
    <ActionButton
      onClick={handleDelete}
      variant="destructive"
      isLoading={deleteAction.isLoading}
      loadingText="Удаление..."
      icon={<Trash2 className="h-4 w-4" />}
    >
      Удалить
    </ActionButton>
  );
};
```

---

## 🎨 ActionButton - Пропсы

```tsx
interface ActionButtonProps {
  // Стандартные пропсы Button
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  
  // Специфичные пропсы
  isLoading?: boolean;              // Флаг загрузки
  loadingText?: string;             // Текст во время загрузки (default: 'Загрузка...')
  icon?: ReactNode;                 // Иконка слева от текста
  showLoadingIcon?: boolean;        // Показывать ли спиннер (default: true)
  
  // Остальные пропсы от Button (onClick, disabled, className и т.д.)
}
```

### Примеры стилизации:

```tsx
// Премиальная кнопка сохранения
<ActionButton
  variant="default"
  size="lg"
  className="shadow-lg hover:shadow-2xl transition-all duration-300"
  icon={<Save className="h-5 w-5" />}
  isLoading={isLoading}
>
  Сохранить
</ActionButton>

// Кнопка удаления
<ActionButton
  variant="destructive"
  size="sm"
  icon={<Trash2 className="h-4 w-4" />}
  isLoading={isDeleting}
  loadingText="Удаление..."
>
  Удалить
</ActionButton>

// Outline кнопка
<ActionButton
  variant="outline"
  icon={<Upload className="h-4 w-4" />}
  isLoading={isUploading}
>
  Загрузить файл
</ActionButton>
```

---

## ⚙️ useActionWithToast - Опции

```tsx
interface UseActionWithToastOptions {
  successMessage?: string;          // Сообщение при успехе
  errorMessage?: string;            // Сообщение при ошибке (или извлекается автоматически)
  showSuccessToast?: boolean;       // Показывать ли уведомление успеха (default: true)
  showErrorToast?: boolean;         // Показывать ли уведомление ошибки (default: true)
  onSuccess?: () => void;           // Callback после успеха
  onError?: (error) => void;        // Callback после ошибки
}
```

### Продвинутые примеры:

**1. Без уведомления об успехе:**

```tsx
const action = useActionWithToast(mutation, state, {
  showSuccessToast: false,  // Не показываем toast
  onSuccess: () => {
    // Но выполняем какое-то действие
    navigate('/projects');
  }
});
```

**2. Кастомная обработка ошибок:**

```tsx
const action = useActionWithToast(mutation, state, {
  errorMessage: 'Произошла критическая ошибка',
  onError: (error) => {
    console.error('Detailed error:', error);
    // Дополнительная логика обработки
  }
});
```

**3. Тихое выполнение (без уведомлений):**

```tsx
const action = useActionWithToast(mutation, state, {
  showSuccessToast: false,
  showErrorToast: false,
  onSuccess: () => {
    // Только callback
  }
});
```

---

## 🔔 Автоматическое извлечение ошибок

Хук автоматически извлекает понятные сообщения из ошибок RTK Query:

### Поддерживаемые форматы ошибок:

1. **HTTP статус коды:**
    - `400` → "Некорректные данные запроса."
    - `401` → "Необходима авторизация."
    - `403` → "Доступ запрещен."
    - `404` → "Ресурс не найден."
    - `409` → "Конфликт данных."
    - `422` → "Ошибка валидации данных."
    - `500` → "Внутренняя ошибка сервера."
    - `503` → "Сервис временно недоступен."

2. **Сетевые ошибки:**
    - `FETCH_ERROR` → "Ошибка сети. Проверьте подключение к интернету."
    - `TIMEOUT_ERROR` → "Превышено время ожидания ответа от сервера."
    - `PARSING_ERROR` → "Ошибка обработки данных от сервера."

3. **Сообщения от сервера:**
    - Автоматически извлекаются из `error.data.message`, `error.data.error`, `error.data.title`

---

## 🎨 Премиальный дизайн уведомлений

### Визуальные типы уведомлений:

| Тип         | Цвет акцента             | Фон              | Использование                            |
|-------------|--------------------------|------------------|------------------------------------------|
| **Success** | 🟢 Зеленый (`#89A51E`)   | Светло-зеленый   | Успешные операции (сохранение, создание) |
| **Error**   | 🔴 Красный (`#E24B4B`)   | Светло-красный   | Ошибки, неудачные операции               |
| **Warning** | 🟠 Оранжевый (`#F59E0B`) | Светло-оранжевый | Предупреждения, требуют внимания         |
| **Info**    | 🔵 Синий (`#3B82F6`)     | Светло-синий     | Информационные сообщения                 |

### Премиальные эффекты:

✨ **Backdrop blur** - размытие фона для глубины  
🎯 **Accent borders** - цветная левая граница (4px) для визуальной иерархии  
🌓 **Автоматическая тема** - синхронизация с light/dark режимом  
💎 **Shadow XL** - премиальные тени для эффекта приподнятости  
⚡ **Smooth transitions** - плавные анимации (300ms)  
🎨 **Rounded XL** - скругленные углы (14px)

### Примеры визуальных стилей:

```tsx
// Success - зеленая акцентная граница + светло-зеленый фон
toast.success('Проект успешно сохранен');

// Error - красная акцентная граница + светло-красный фон
toast.error('Не удалось загрузить данные');

// Warning - оранжевая акцентная граница + светло-оранжевый фон
toast.warning('Некоторые поля не заполнены');

// Info - синяя акцентная граница + светло-синий фон
toast.info('Проект находится на модерации');
```

### Автоматические возможности:

- ✅ **Адаптация к теме** - автоматическая светлая/темная тема
- ✅ **Мобильная оптимизация** - адаптируются под размер экрана
- ✅ **Стекинг** - до 5 уведомлений одновременно с правильным позиционированием
- ✅ **Кнопка закрытия** - премиальный стиль с hover-эффектом
- ✅ **Автозакрытие** - через 4 секунды (настраивается)
- ✅ **Rich colors** - цветные иконки для типов уведомлений

### Настройка Toaster (в App.tsx):

```tsx
<Toaster 
  position="top-right"      // Позиция: top-left, top-center, top-right, bottom-left, etc.
  expand={false}            // Не расширять на весь экран
  closeButton               // Премиальная кнопка закрытия
  duration={4000}           // Длительность в мс (default: 4000)
  visibleToasts={5}         // Максимум видимых уведомлений одновременно
  gap={12}                  // Расстояние между уведомлениями (px)
  offset={16}               // Отступ от края экрана (px)
/>
```

**⚠️ ВАЖНО:**

- НЕ используй `richColors` prop - он переопределяет системные цвета встроенным `#008A2E`
- Цвета контролируются через CSS в `globals.css` с использованием системных переменных
- Success: `hsl(var(--primary))` → #89A51E (light) / #9CCF33 (dark)
- Error: `hsl(var(--destructive))` → #E24B4B (light) / #FF6B6B (dark)

> 📖 **Подробная документация:** См. [TOASTER.md](./TOASTER.md) для полного руководства по премиальным уведомлениям,
> включая кастомизацию, цветовые схемы и продвинутые примеры.

---

## 📋 Миграция существующего кода

### Было:

```tsx
const [updateProject] = useUpdateProjectMutation();

const handleSave = async (data) => {
  try {
    await updateProject({ projectId, body: data }).unwrap();
    // Вручную показываем уведомление
    toast.success('Сохранено!');
  } catch (error) {
    console.error(error);
    toast.error('Ошибка!');
  }
};

<Button disabled={isLoading} type="submit">
  {isLoading ? 'Загрузка...' : 'Сохранить'}
</Button>
```

### Стало:

```tsx
const [updateProject, updateState] = useUpdateProjectMutation();
const saveAction = useActionWithToast(updateProject, updateState, {
  successMessage: 'Проект сохранен',
  errorMessage: 'Ошибка сохранения'
});

const handleSave = async (data) => {
  await saveAction.execute({ projectId, body: data });
};

<ActionButton
  isLoading={saveAction.isLoading}
  loadingText="Сохранение..."
  type="submit"
>
  Сохранить
</ActionButton>
```

**Преимущества:**

- ✅ Меньше кода (нет try/catch, нет ручных toast)
- ✅ Автоматическое извлечение ошибок
- ✅ Премиальный UI с анимациями
- ✅ Консистентный UX во всем приложении
- ✅ Переиспользуемая логика

---

## 🔧 Интеграция в существующие компоненты

### 1. Формы с react-hook-form:

```tsx
const [upsert, upsertState] = useUpsertMutation();
const action = useActionWithToast(upsert, upsertState, {
  successMessage: 'Данные сохранены',
  onSuccess: () => form.reset(form.getValues(), { keepDirty: false })
});

const onSubmit = async (data) => {
  await action.execute({ projectId, body: data });
};
```

### 2. Кнопки действий (без формы):

```tsx
const [deleteItem, deleteState] = useDeleteMutation();
const deleteAction = useActionWithToast(deleteItem, deleteState, {
  successMessage: 'Удалено'
});

<ActionButton onClick={() => deleteAction.execute(itemId)} />
```

### 3. Модальные окна с действиями:

```tsx
const [createProject, createState] = useCreateMutation();
const createAction = useActionWithToast(createProject, createState, {
  successMessage: 'Проект создан',
  onSuccess: () => setOpen(false)  // Закрываем модалку
});
```

---

## ✅ Checklist для новых форм/кнопок

При добавлении новых действий:

- [ ] Импортировать `useActionWithToast` и `ActionButton`
- [ ] Получить мутацию с состоянием: `const [mutation, state] = useMutation()`
- [ ] Обернуть в `useActionWithToast` с сообщениями успеха/ошибки
- [ ] Заменить обычные кнопки на `ActionButton`
- [ ] Передать `isLoading` в `ActionButton`
- [ ] Добавить иконку и `loadingText` для лучшего UX
- [ ] Применить премиальные стили (тени, переходы)

---

## 🎯 Best Practices

1. **Всегда указывай понятные сообщения:**
   ```tsx
   successMessage: 'Инвестиционные характеристики сохранены'  // ✅
   successMessage: 'Сохранено'  // ❌ Слишком общее
   ```

2. **Добавляй иконки к кнопкам:**
   ```tsx
   icon={<Save className="h-4 w-4" />}  // ✅
   ```

3. **Используй callback onSuccess для side-effects:**
   ```tsx
   onSuccess: () => {
     form.reset();
     navigate('/projects');
   }
   ```

4. **Не дублируй обработку ошибок:**
   ```tsx
   // ❌ Не нужно
   const onSubmit = async (data) => {
     try {
       await action.execute(data);
     } catch (error) {
       console.error(error);  // Хук уже обрабатывает
     }
   };
   
   // ✅ Достаточно
   const onSubmit = async (data) => {
     await action.execute(data);
   };
   ```

5. **Применяй премиальные стили:**
   ```tsx
   className="shadow-lg hover:shadow-xl transition-all duration-300"
   ```

---

## 🔍 Troubleshooting

**Проблема:** Уведомления не появляются  
**Решение:** Убедитесь, что `<Toaster />` добавлен в `App.tsx`

**Проблема:** Текст ошибки непонятный  
**Решение:** Укажите кастомный `errorMessage` в опциях

**Проблема:** Кнопка не блокируется во время загрузки  
**Решение:** Передайте `isLoading={saveAction.isLoading}` в `ActionButton`

**Проблема:** Форма не сбрасывается после успеха  
**Решение:** Добавьте `form.reset()` в `onSuccess` callback

**Проблема:** Success уведомление показывает неправильный цвет (#008A2E вместо системного #89A51E)  
**Решение:**

1. Убедитесь, что в `App.tsx` НЕ используется `richColors` prop на `<Toaster />`
2. Проверьте наличие CSS override в `/src/styles/globals.css`:

```css
[data-sonner-toast][data-type="success"] {
    border-left: 4px solid hsl(var(--primary)) !important;
}
[data-sonner-toast][data-type="success"] [data-icon] {
    color: hsl(var(--primary)) !important;
}
```

3. Очистите кэш браузера (Cmd+Shift+R)

**Проблема:** Тема уведомлений не переключается между light/dark  
**Решение:**

1. Проверьте, что `document.documentElement` имеет класс `.dark` в темной теме
2. MutationObserver в `sonner.tsx` автоматически следит за изменениями

---

## 📚 Примеры применения в проекте

- ✅ `EditProjectInvestmentCharacteristics.tsx` - сохранение инвестиционных характеристик
- ⏳ Ожидают миграции: все формы редактирования проектов, документов, этапов

---

## 🚀 Планы развития

1. **Optimistic Updates** - оптимистичные обновления для лучшего UX
2. **Undo/Redo** - отмена действий через toast
3. **Batch Actions** - массовые операции с прогресс-баром
4. **Custom Toast Components** - кастомные компоненты уведомлений для сложных сценариев
