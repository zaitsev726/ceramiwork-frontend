# 🚀 Quick Start - Система уведомлений и действий

> Быстрое руководство по использованию системы уведомлений в проекте Kapital Frontend

---

## ⚡ Минимальный пример (3 строки)

```tsx
const [mutation, state] = useMutation();
const action = useActionWithToast(mutation, state, { successMessage: 'Сохранено' });
<ActionButton isLoading={action.isLoading} onClick={() => action.execute(data)}>Сохранить</ActionButton>
```

---

## 📦 Импорты

```tsx
import { useActionWithToast } from '@/hooks/useActionWithToast';
import { ActionButton } from '@/components/ui/custom/ActionButton';
import { Save } from 'lucide-react'; // Опционально: иконки
```

---

## 🎯 Паттерны использования

### 1. Форма с сохранением

```tsx
const MyForm: FC = () => {
  const form = useForm<FormValues>();
  const [saveData, saveState] = useSaveDataMutation();
  
  const saveAction = useActionWithToast(saveData, saveState, {
    successMessage: 'Данные успешно сохранены',
    onSuccess: () => form.reset()
  });
  
  return (
    <form onSubmit={form.handleSubmit((data) => saveAction.execute(data))}>
      {/* поля формы */}
      
      <ActionButton
        type="submit"
        isLoading={saveAction.isLoading}
        icon={<Save className="h-4 w-4" />}
      >
        Сохранить
      </ActionButton>
    </form>
  );
};
```

### 2. Кнопка удаления

```tsx
const DeleteButton: FC<{ id: string }> = ({ id }) => {
  const [deleteItem, deleteState] = useDeleteItemMutation();
  
  const deleteAction = useActionWithToast(deleteItem, deleteState, {
    successMessage: 'Элемент удален'
  });
  
  return (
    <ActionButton
      onClick={() => deleteAction.execute(id)}
      variant="destructive"
      isLoading={deleteAction.isLoading}
    >
      Удалить
    </ActionButton>
  );
};
```

### 3. Кнопка создания

```tsx
const CreateButton: FC = () => {
  const [createItem, createState] = useCreateItemMutation();
  
  const createAction = useActionWithToast(createItem, createState, {
    successMessage: 'Элемент создан',
    onSuccess: () => navigate('/items')
  });
  
  return (
    <ActionButton
      onClick={() => createAction.execute(newItemData)}
      isLoading={createAction.isLoading}
    >
      Создать
    </ActionButton>
  );
};
```

---

## 🎨 Типы уведомлений

```tsx
// Автоматические (через useActionWithToast)
// - Успех: зеленая граница + галочка
// - Ошибка: красная граница + крестик

// Ручные (через toast)
toast.success('Успех');        // 🟢 Зеленый
toast.error('Ошибка');         // 🔴 Красный
toast.warning('Внимание');     // 🟠 Оранжевый
toast.info('Информация');      // 🔵 Синий
```

---

## ⚙️ Опции useActionWithToast

```tsx
useActionWithToast(mutation, state, {
  successMessage: string;           // Сообщение при успехе
  errorMessage?: string;            // Кастомное сообщение при ошибке
  showSuccessToast?: boolean;       // Показывать ли toast успеха (default: true)
  showErrorToast?: boolean;         // Показывать ли toast ошибки (default: true)
  onSuccess?: () => void;           // Callback после успеха
  onError?: (error) => void;        // Callback после ошибки
});
```

---

## 🎛 Пропсы ActionButton

```tsx
<ActionButton
  isLoading={boolean}              // Флаг загрузки
  loadingText="Загрузка..."        // Текст при загрузке
  icon={<Icon />}                  // Иконка слева
  variant="default"                // Стиль: default | destructive | outline | secondary | ghost | link
  size="default"                   // Размер: default | sm | lg | icon
  disabled={boolean}               // Отключить кнопку
  onClick={handler}                // Обработчик клика
  type="button"                    // Тип: button | submit | reset
  className="..."                  // Дополнительные классы
>
  Текст кнопки
</ActionButton>
```

---

## 🔧 Частые кейсы

### Без уведомления об успехе

```tsx
const action = useActionWithToast(mutation, state, {
  showSuccessToast: false,
  onSuccess: () => navigate('/next-page')
});
```

### Кастомная ошибка

```tsx
const action = useActionWithToast(mutation, state, {
  errorMessage: 'Критическая ошибка системы',
  onError: (error) => console.error(error)
});
```

### С подтверждением

```tsx
const handleDelete = async () => {
  if (confirm('Удалить элемент?')) {
    await deleteAction.execute(id);
  }
};
```

### С навигацией после успеха

```tsx
const action = useActionWithToast(mutation, state, {
  successMessage: 'Проект создан',
  onSuccess: () => navigate(`/projects/${newProjectId}`)
});
```

---

## 🐛 Troubleshooting

| Проблема                     | Решение                                                         |
|------------------------------|-----------------------------------------------------------------|
| Уведомление не появляется    | Проверьте, что `<Toaster />` добавлен в `App.tsx`               |
| Кнопка не показывает loading | Передайте `isLoading={action.isLoading}`                        |
| Ошибка не понятна            | Добавьте кастомный `errorMessage` в опции                       |
| Тема не переключается        | Убедитесь, что `.dark` класс есть на `document.documentElement` |

---

## 📚 Полная документация

- **[README.md](./README.md)** - общий обзор документации
- **[ACTION_SYSTEM.md](./ACTION_SYSTEM.md)** - подробное руководство по системе действий
- **[TOASTER.md](./TOASTER.md)** - глубокая кастомизация уведомлений

---

## ✅ Чеклист для новой формы

- [ ] Импортировать `useActionWithToast` и `ActionButton`
- [ ] Обернуть мутацию в `useActionWithToast`
- [ ] Заменить кнопку на `ActionButton`
- [ ] Добавить `onSuccess` callback для сброса формы
- [ ] Проверить loading состояние
- [ ] Проверить уведомления (успех зеленое, ошибка красное)

---

**🎉 Готово к использованию!**

Для более детальной информации см. полную документацию выше.
