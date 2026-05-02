# 📚 Документация проекта Kapital Frontend

## Обзор

Здесь собрана техническая документация по компонентам, системам и паттернам проекта.

---

## 🎯 Основные разделы

### [ACTION_SYSTEM.md](./ACTION_SYSTEM.md) - Система уведомлений и действий с загрузкой

**Когда использовать:** При работе с формами, кнопками действий (сохранить, удалить, создать и т.д.)

**Что включено:**

- ✅ `useActionWithToast` - хук для обработки мутаций RTK Query с автоматическими уведомлениями
- ✅ `ActionButton` - премиальная кнопка с индикатором загрузки
- ✅ Автоматическое извлечение ошибок из RTK Query
- ✅ Примеры миграции существующего кода

**Основные возможности:**

- Автоматические уведомления об успехе/ошибке
- Умное извлечение сообщений из HTTP ошибок (400, 401, 404, 500 и т.д.)
- Индикаторы загрузки на кнопках
- Callbacks для дополнительной логики (onSuccess, onError)

**Быстрый старт:**

```tsx
import { useActionWithToast } from '@/hooks/useActionWithToast';
import { ActionButton } from '@/components/ui/custom/ActionButton';

const [mutation, state] = useMutation();
const action = useActionWithToast(mutation, state, {
  successMessage: 'Сохранено'
});

<ActionButton isLoading={action.isLoading} onClick={() => action.execute(data)}>
  Сохранить
</ActionButton>
```

---

### [TOASTER.md](./TOASTER.md) - Премиальная система уведомлений

**Когда использовать:** Для глубокой кастомизации уведомлений, изменения стилей, создания специальных типов уведомлений

**Что включено:**

- ✅ Подробное описание премиальных стилей
- ✅ Цветовые схемы для light/dark тем
- ✅ Размеры и spacing спецификации
- ✅ Примеры всех типов уведомлений (success, error, warning, info, custom)
- ✅ Опции кастомизации
- ✅ Best practices и troubleshooting

**Основные возможности:**

- 🎨 **Backdrop blur** - размытие фона для глубины
- 🎯 **Accent borders** - цветные левые границы по типу уведомления
- 🌓 **Автоматическая тема** - синхронизация с темой приложения
- 💎 **Shadow XL** - премиальные тени
- ⚡ **Smooth transitions** - плавные анимации

**Визуальные типы:**

- 🟢 **Success** - зеленый акцент (#89A51E) для успешных операций
- 🔴 **Error** - красный акцент (#E24B4B) для ошибок
- 🟠 **Warning** - оранжевый акцент (#F59E0B) для предупреждений
- 🔵 **Info** - синий акцент (#3B82F6) для информации

**Быстрый старт:**

```tsx
import { toast } from 'sonner';

// Базовое использование
toast.success('Данные сохранены');
toast.error('Не удалось загрузить');
toast.warning('Некоторые поля не заполнены');
toast.info('Проект на модерации');

// Кастомное уведомление с действием
toast.success('Элемент удален', {
  description: 'ID: 12345',
  action: {
    label: 'Отменить',
    onClick: () => restoreItem()
  }
});
```

---

## 🔗 Связь между документами

```
ACTION_SYSTEM.md (Высокоуровневая система)
    ↓
    использует
    ↓
TOASTER.md (Низкоуровневая конфигурация уведомлений)
```

**Рекомендация:**

1. **Начните с ACTION_SYSTEM.md** - если работаете с формами и кнопками действий
2. **Перейдите к TOASTER.md** - если нужна глубокая кастомизация уведомлений

---

## 📋 Чеклист для новых форм и действий

### При создании новой формы с сохранением:

- [ ] Импортировать `useActionWithToast` и `ActionButton`
- [ ] Обернуть мутацию в `useActionWithToast` с сообщениями
- [ ] Заменить обычную кнопку на `ActionButton`
- [ ] Добавить callback `onSuccess` для сброса формы
- [ ] Проверить отображение loading состояния
- [ ] Проверить уведомление об успехе (зеленое с галочкой)
- [ ] Проверить уведомление об ошибке (красное с иконкой)

### При создании кнопки действия (удалить, создать и т.д.):

- [ ] Импортировать `useActionWithToast` и `ActionButton`
- [ ] Обернуть мутацию в `useActionWithToast`
- [ ] Использовать `ActionButton` с `isLoading={action.isLoading}`
- [ ] Добавить иконку из `lucide-react` (опционально)
- [ ] Добавить подтверждение для деструктивных действий
- [ ] Проверить работу уведомлений

---

## 🎨 Дизайн-система

### Цвета темы:

**Светлая тема:**

- Primary (зеленый): `#89A51E`
- Destructive (красный): `#E24B4B`
- Warning (оранжевый): `#F59E0B`
- Info (синий): `#3B82F6`

**Темная тема:**

- Primary (зеленый): `#9CCF33`
- Destructive (красный): `#FF6B6B`

### Spacing и размеры:

- **Border radius**: 14px (`rounded-xl`)
- **Shadow**: `shadow-xl` для уведомлений
- **Gap**: 12px между уведомлениями
- **Offset**: 16px от края экрана
- **Duration**: 4000ms (4 секунды)

### Премиальные эффекты:

- **Backdrop blur**: `backdrop-blur-sm` на уведомлениях
- **Transitions**: `300ms` для всех анимаций
- **Hover effects**: `hover:shadow-2xl`, `hover:bg-primary/90`
- **Active scale**: `active:scale-[0.98]` на кнопках

---

## 🛠 Технический стек

- **React**: 18.2.0
- **TypeScript**: 5.5.4
- **RTK Query**: Redux Toolkit для API мутаций
- **shadcn UI**: Компоненты UI (Button, Card, Form и т.д.)
- **sonner**: Библиотека для toast уведомлений
- **Tailwind CSS**: Стилизация с кастомными CSS переменными
- **lucide-react**: Иконки

---

## 📚 Примеры использования

### Пример 1: Форма редактирования проекта

Полный пример в файле: `/src/components/Projects2/edit/EditProjectInvestmentCharacteristics.tsx`

### Пример 2: Кнопка удаления

```tsx
const DeleteButton: FC<{ itemId: string }> = ({ itemId }) => {
  const [deleteItem, deleteState] = useDeleteItemMutation();
  
  const deleteAction = useActionWithToast(deleteItem, deleteState, {
    successMessage: 'Элемент удален',
  });
  
  return (
    <ActionButton
      onClick={() => deleteAction.execute(itemId)}
      variant="destructive"
      isLoading={deleteAction.isLoading}
    >
      Удалить
    </ActionButton>
  );
};
```

### Пример 3: Кастомное уведомление с иконкой

```tsx
import { TrendingUp } from 'lucide-react';

toast.success('Инвестиция добавлена', {
  description: `Сумма: ${amount} ₽`,
  icon: <TrendingUp className="h-5 w-5" />,
  duration: 5000
});
```

---

## 🐛 Troubleshooting

### Уведомление не появляется

1. Проверьте, что `<Toaster />` добавлен в `App.tsx`
2. Убедитесь, что импортирован `import { toast } from 'sonner'`
3. Проверьте консоль на ошибки

### Тема не переключается

1. Проверьте, что `document.documentElement` имеет класс `.dark` в темной теме
2. MutationObserver в `sonner.tsx` следит за изменениями атрибута `class`

### Кнопка не показывает loading

1. Проверьте, что передан `isLoading={action.isLoading}`
2. Убедитесь, что используется `ActionButton` а не обычная `Button`

### Ошибка не извлекается правильно

1. Проверьте формат ошибки в консоли
2. При необходимости добавьте кастомный `errorMessage` в опции хука
3. Используйте `onError` callback для дополнительной обработки

---

## 📞 Дополнительная помощь

Если возникли вопросы или нужна помощь с интеграцией:

1. Прочитайте [ACTION_SYSTEM.md](./ACTION_SYSTEM.md) для общей информации о системе
2. Изучите [TOASTER.md](./TOASTER.md) для глубокой кастомизации уведомлений
3. Посмотрите примеры в коде проекта

---

**Создано:** 2025  
**Версия:** 1.0.0  
**Статус:** ✅ Production Ready
