# 🎯 Промпты для разработки

## Основной промпт: `webcode.prompt.md`

**Единый источник истины** для генерации React компонентов в проекте.

### 📦 Содержимое:

#### 1. **Архитектурные принципы**
- ✅ Container/Presentation паттерн
- ✅ Обязательная структура компонентов
- ✅ Single Responsibility Principle
- ✅ Типизация TypeScript

#### 2. **Работа с UI компонентами**
- ✅ **shadcn MCP сервер** - поиск и использование компонентов
- ✅ Приоритет выбора компонентов (существующие → shadcn → композиция → новые)
- ✅ Примеры работы с MCP инструментами

#### 3. **Документация через Context7**
- ✅ **Таблица библиотек** с Library IDs (React, TypeScript, Redux и др.)
- ✅ **Процесс работы** - 4 шага от вопроса до адаптации
- ✅ **Типичные сценарии** для каждой технологии
- ✅ **Правила использования** и best practices

#### 4. **Премиальный дизайн**
- ✅ **Системная тема** - ТОЛЬКО семантические цвета
- ✅ Принципы премиального дизайна
- ✅ Правильные и неправильные примеры

#### 5. **Best Practices**
- ✅ Обработка состояний (QueryHandler)
- ✅ Формы и валидация
- ✅ Производительность
- ✅ UX и визуальные принципы

---

## 🚀 Быстрый старт

### При создании нового компонента:

**1️⃣ Структура (Container/Presentation):**
```typescript
// Container - логика запросов
export const Component: FC<{ projectId: string }> = ({ projectId }) => {
  const query = useWrappedRTKQuery(useApiQuery(projectId));
  
  return (
    <QueryHandler {...query}>
      {data => <ComponentContent {...data} />}
    </QueryHandler>
  );
};

// Presentation - UI логика
const ComponentContent: FC<Props> = (props) => {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-foreground">...</CardTitle>
      </CardHeader>
    </Card>
  );
};
```

**2️⃣ Проверь shadcn компоненты:**
```typescript
// Поиск нужного компонента
mcp_shadcn_search_items_in_registries(["@shadcn"], "dialog")

// Просмотр примеров
mcp_shadcn_get_item_examples_from_registries(["@shadcn"], "dialog-demo")

// Установка (если нужно)
mcp_shadcn_get_add_command_for_items(["@shadcn/dialog"])
```

**3️⃣ Используй Context7 для сложной логики:**
```typescript
// Пример: нужен RTK Query с типизацией
mcp_context7_get-library-docs({
  context7CompatibleLibraryID: "/reduxjs/redux-toolkit",
  topic: "optimistic updates with TypeScript",
  tokens: 10000
})
```

**4️⃣ ОБЯЗАТЕЛЬНО: только системные цвета:**
```typescript
// ✅ ПРАВИЛЬНО
className="bg-primary text-primary-foreground hover:bg-primary/90"
className="bg-accent text-accent-foreground border-border"

// ❌ НЕПРАВИЛЬНО
className="bg-green-500 text-white hover:bg-green-600"
className="border-blue-200"
```

---

## 📋 Чеклист качества кода

Перед коммитом убедись:

### Архитектура
- [ ] ✅ Container/Presentation разделение
- [ ] ✅ `QueryHandler` для всех API запросов
- [ ] ✅ TypeScript типизация для всех props и данных
- [ ] ✅ Использованы компоненты из `@/components/ui/*` или shadcn

### Дизайн
- [ ] ✅ **Только системные цвета** (`bg-primary`, `text-foreground`, `border-border`)
- [ ] ✅ Responsive дизайн (`md:grid-cols-2`, breakpoints)
- [ ] ✅ Hover/focus/active состояния
- [ ] ✅ Плавные transitions (`transition-all`, `duration-300`)
- [ ] ✅ Премиальные shadows и spacing

### Функциональность
- [ ] ✅ Обработка ошибок (try/catch с логированием)
- [ ] ✅ Loading состояния (из RTK Query)
- [ ] ✅ Empty states с понятными сообщениями
- [ ] ✅ Семантическая разметка (правильные заголовки)

---

## 🎨 MCP Серверы - Примеры

### shadcn MCP (UI компоненты)
```typescript
// 1. Поиск компонента
mcp_shadcn_search_items_in_registries(["@shadcn"], "table")
// Результат: table, data-table, ...

// 2. Детали компонента
mcp_shadcn_view_items_in_registries(["@shadcn/table"])
// Результат: полная информация, файлы, зависимости

// 3. Примеры использования
mcp_shadcn_get_item_examples_from_registries(["@shadcn"], "table-demo")
// Результат: готовый код примера

// 4. Команда установки
mcp_shadcn_get_add_command_for_items(["@shadcn/table"])
// Результат: npx shadcn@latest add table
```

### Context7 MCP (документация библиотек)
```typescript
// 1. Найти Library ID
mcp_context7_resolve-library-id("react-hook-form")
// Результат: /react-hook-form/react-hook-form

// 2. Получить документацию
mcp_context7_get-library-docs({
  context7CompatibleLibraryID: "/reduxjs/redux-toolkit",
  topic: "RTK Query cache invalidation after mutation",
  tokens: 10000
})
// Результат: примеры кода, API референсы, best practices
```

---

## 🎯 Типичные сценарии

### Сценарий 1: Создание формы
```typescript
// 1. Ищу компонент формы в shadcn
mcp_shadcn_search("form")

// 2. Смотрю пример
mcp_shadcn_get_item_examples("form-demo")

// 3. Получаю документацию React Hook Form
mcp_context7_get-library-docs({
  libraryID: "/react-hook-form/react-hook-form",
  topic: "validation with TypeScript and useFieldArray"
})

// 4. Создаю по паттерну Container/Presentation
```

### Сценарий 2: RTK Query с кешированием
```typescript
// 1. Получаю документацию RTK Query
mcp_context7_get-library-docs({
  libraryID: "/reduxjs/redux-toolkit",
  topic: "optimistic updates and cache invalidation"
})

// 2. Адаптирую под проект с useWrappedRTKQuery
// 3. Оборачиваю в QueryHandler
```

### Сценарий 3: Сложная типизация
```typescript
// 1. Ищу в TypeScript документации
mcp_context7_get-library-docs({
  libraryID: "/microsoft/typescript",
  topic: "generic constraints for API response types"
})

// 2. Применяю к нашим RTK Query endpoints
```

---

## 📚 Структура файлов

```
.github/prompts/
├── webcode.prompt.md  # ← ЕДИНСТВЕННЫЙ промпт (используй этот!)
└── README.md          # ← Эта шпаргалка
```

**Почему только один файл?**
- ✅ Вся информация в одном месте - легко поддерживать
- ✅ AI ассистент видит всё сразу - более точные результаты
- ✅ Нет фрагментации знаний - нет противоречий
- ✅ Проще обновлять - одна точка правки

---

## � Полезные ссылки

### Основной промпт
- [`webcode.prompt.md`](./webcode.prompt.md) - **НАЧНИ ОТСЮДА**

### Внешние ресурсы
- [shadcn/ui](https://ui.shadcn.com/) - UI компоненты
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [React Hook Form](https://react-hook-form.com/) - Формы
- [TypeScript](https://www.typescriptlang.org/) - Типизация

---

## 🔄 Обновления

**Последнее обновление:** 5 октября 2025

**Изменения:**
- ✅ Консолидация всей информации в `webcode.prompt.md`
- ✅ Удален избыточный `mcp-context7-usage.md`
- ✅ Добавлены практические примеры MCP серверов
- ✅ Обновлен чеклист качества кода
- ✅ Добавлены типичные сценарии использования
