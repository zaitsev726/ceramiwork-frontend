## Архитектурные принципы для компонентов React

### 🎯 Мотивация и цель дизайна
**Это инвестиционное приложение премиум-класса для управления капиталом и недвижимостью.** 

Создавай компоненты, которые выглядят **современно, дорого и профессионально** — как будто их разработала топовая дизайн-студия для крупного банка или инвестиционной компании. Пользователи должны **восхищаться интерфейсом** и с гордостью показывать его другим инвесторам.

**Каждый компонент должен:**
- Излучать **премиальность и надежность** 
- Быть **визуально впечатляющим**, но не отвлекать от контента
- Создавать ощущение **дорогого, качественного продукта**
- Мотивировать пользователей **проводить больше времени в приложении**
- Вызывать **доверие к инвестиционным решениям**

Избегай простых, скучных интерфейсов — каждый элемент должен выглядеть так, словно в него вложили серьезные инвестиции.

### Основная структура
- При написании компонент используй React и TypeScript.
- Разделяй код на логику отображения и логику сбора данных, используя паттерн Container/Presentation.

### Обязательная структура компонента
```typescript
// Основной контейнер с логикой запросов
export const ComponentName: FC<{ projectId: string }> = ({ projectId }) => {
  const query = useWrappedRTKQuery(useApiQuery(projectId));
  
  return (
    <QueryHandler {...query}>
      {data => <ComponentNameContent {...data} />}
    </QueryHandler>
  );
};

// Презентационный компонент
const ComponentNameContent: FC<ComponentProps> = (props) => {
  // Render logic
};
```

### Обязательные импорты и зависимости
- Всегда импортируй `FC` из React для типизации функциональных компонентов
- Используй `QueryHandler` из `@/components/common/DataQuery` для обработки состояний запросов
- Используй `useWrappedRTKQuery` из `@/utils/rtk/WrappedQueryResult` для работы с RTK Query
- Импортируй UI компоненты из `@/components/ui/*` (Card, Button, Dialog и т.д.)
- Импортируй клиенты API из соответствующих папок `@/clients/*`

### 🔧 Работа с shadcn компонентами через MCP сервер

#### Когда использовать MCP сервер shadcn:
1. **Поиск компонентов** - когда нужно найти подходящий компонент для задачи
2. **Изучение примеров** - когда нужно посмотреть примеры использования компонента
3. **Добавление новых компонентов** - когда компонент отсутствует в проекте
4. **Проверка API** - когда нужно уточнить props и возможности компонента

#### Доступные MCP инструменты для shadcn:
- `mcp_shadcn_search_items_in_registries` - поиск компонентов по ключевым словам
- `mcp_shadcn_view_items_in_registries` - просмотр детальной информации о компоненте
- `mcp_shadcn_get_item_examples_from_registries` - получение примеров использования
- `mcp_shadcn_get_add_command_for_items` - получение команды для установки компонента

#### Workflow при создании нового компонента:
1. **Сначала ищи** существующий shadcn компонент через MCP сервер
2. **Изучи примеры** использования через `get_item_examples_from_registries`
3. **Проверяй наличие** компонента в `@/components/ui/*` перед использованием
4. **Если отсутствует** - используй `get_add_command_for_items` для получения команды установки
5. **Адаптируй** под архитектуру проекта и системную тему

#### Примеры использования MCP инструментов:

```typescript
// 1. Нужен компонент для отображения данных таблицей?
// Сначала ищи через MCP: "table", "data-table"

// 2. Нужен modal/dialog?
// Ищи: "dialog", "modal", "drawer", "sheet"

// 3. Нужен date picker?
// Ищи: "calendar", "date-picker", "date-range"

// 4. Нужен chart/график?
// Ищи: "chart-bar", "chart-line", "chart-pie"
```

#### ⚠️ Важные правила:
- **ВСЕГДА используй существующие shadcn компоненты** вместо создания своих
- **НО: shadcn это ТОЛЬКО базовые компоненты** - обязательно стилизуй их для премиального вида
- **Проверяй примеры** перед использованием нового компонента
- **Адаптируй и УЛУЧШАЙ стили** под премиальный дизайн (см. раздел "Стилизация и премиальный дизайн")
- **Не изобретай велосипед** - в shadcn есть 423 компонента и примера
- **Композиция** - комбинируй простые компоненты для сложных UI

#### Приоритет выбора компонентов:
1. ✅ **Существующий компонент из `@/components/ui/*`** (уже в проекте)
2. ✅ **Shadcn компонент из регистра @shadcn** (через MCP сервер)
3. ✅ **Композиция существующих компонентов**
4. ❌ **Создание нового с нуля** (только в крайнем случае)

#### 🎨 КРИТИЧЕСКИ ВАЖНО: shadcn ≠ Финальный дизайн
**shadcn компоненты - это ТОЛЬКО фундамент, НЕ финальный результат!**

Примеры из shadcn выглядят **просто и минималистично** - это нормально для библиотеки компонентов.  
**НО:** Наше приложение должно выглядеть **премиально и дорого**, поэтому:

✅ **ПРАВИЛЬНО** - Используй shadcn + премиальная стилизация:
```tsx
// Базовый Card из shadcn + премиальные стили
<Card className="shadow-xl hover:shadow-2xl transition-all duration-300 border-l-4 border-l-primary bg-gradient-to-r from-card to-muted/30">
  <CardHeader className="pb-3">
    <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-3">
      <TrendingUp className="h-6 w-6 text-primary" />
      Инвестиционный портфель
    </CardTitle>
    <p className="text-muted-foreground text-sm mt-2">Активы на сумму 50 млн ₽</p>
  </CardHeader>
  <CardContent className="space-y-4">
    {/* Контент с премиальным spacing */}
  </CardContent>
</Card>
```

❌ **НЕПРАВИЛЬНО** - Просто копируешь пример из shadcn без стилизации:
```tsx
// Скучно, просто, дешево
<Card>
  <CardHeader>
    <CardTitle>Портфель</CardTitle>
  </CardHeader>
  <CardContent>
    {/* Контент */}
  </CardContent>
</Card>
```

#### 🚫 Анти-паттерны дизайна (ИЗБЕГАЙ):

**1. "Карточка в карточке в карточке"** - излишняя вложенность
```tsx
❌ ПЛОХО:
<Card>
  <CardHeader>
    <CardTitle>Этап 1</CardTitle>
  </CardHeader>
  <CardContent>
    <Card>  {/* Еще одна карточка внутри! */}
      <CardHeader>
        <CardTitle>Информация</CardTitle>
      </CardHeader>
      <CardContent>
        <Card>  {/* И еще одна! */}
          <CardContent>Данные</CardContent>
        </Card>
      </CardContent>
    </Card>
  </CardContent>
</Card>

✅ ХОРОШО:
<Card className="shadow-lg border-l-4 border-l-primary">
  <CardContent className="space-y-6 pt-6">
    {/* Прямое содержимое без лишней вложенности */}
    <div className="flex items-center justify-between">
      <h3 className="text-xl font-semibold text-foreground">Информация</h3>
      <Badge variant="outline">Активно</Badge>
    </div>
    <div className="space-y-3">
      {/* Данные */}
    </div>
  </CardContent>
</Card>
```

**2. "Монотонный серый цвет"** - отсутствие визуальной иерархии
```tsx
❌ ПЛОХО:
<div className="text-gray-500">  {/* Кастомный цвет! */}
  <p className="text-gray-600">Сумма</p>
  <p className="text-gray-700">10 000 000</p>
</div>

✅ ХОРОШО:
<div className="space-y-2">
  <p className="text-muted-foreground text-sm">Сумма</p>
  <p className="text-foreground text-2xl font-bold">10 000 000 ₽</p>
  <div className="h-1 w-20 bg-primary rounded-full" /> {/* Акцент */}
</div>
```

**3. "Плоский интерфейс без глубины"** - отсутствие теней и переходов
```tsx
❌ ПЛОХО:
<Card>
  <CardContent>Контент</CardContent>
</Card>

✅ ХОРОШО:
<Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
  <CardContent className="p-6">Контент</CardContent>
</Card>
```

**4. "Тесный spacing"** - экономия на отступах
```tsx
❌ ПЛОХО:
<div className="space-y-1 p-2">
  <p>Заголовок</p>
  <p>Текст</p>
</div>

✅ ХОРОШО:
<div className="space-y-4 p-6">
  <h3 className="text-xl font-semibold">Заголовок</h3>
  <p className="text-muted-foreground leading-relaxed">Текст</p>
</div>
```

**5. "Отсутствие визуальных акцентов"** - всё выглядит одинаково
```tsx
❌ ПЛОХО:
<Card>
  <CardContent>
    <p>Важная информация</p>
    <p>Обычная информация</p>
  </CardContent>
</Card>

✅ ХОРОШО:
<Card className="border-l-4 border-l-primary">  {/* Акцентная граница */}
  <CardContent className="space-y-4">
    <div className="bg-accent/10 border border-accent rounded-lg p-4">
      <p className="text-accent-foreground font-semibold">
        Важная информация
      </p>
    </div>
    <p className="text-muted-foreground">Обычная информация</p>
  </CardContent>
</Card>
```

#### 💎 Обязательные элементы премиального дизайна:

1. **Тени и глубина**: `shadow-lg`, `shadow-xl`, `hover:shadow-2xl`
2. **Плавные переходы**: `transition-all duration-300`
3. **Акцентные границы**: `border-l-4 border-l-primary`
4. **Градиенты** (деликатные): `bg-gradient-to-r from-background to-muted/30`
5. **Щедрый spacing**: `p-6`, `p-8`, `gap-6`, `space-y-6`
6. **Иконки**: всегда добавляй иконки к важным элементам
7. **Визуальная иерархия**: крупные заголовки (`text-2xl font-bold`), четкие уровни
8. **Hover-эффекты**: `hover:scale-105`, `hover:bg-accent`, `hover:shadow-xl`
9. **Микроанимации**: subtle движения, pulse для активных элементов
10. **Контрастные акценты**: используй `bg-accent`, `border-primary` для важных зон

### 📚 Работа с документацией через MCP Context7

**ВАЖНО:** При возникновении сложных вопросов по технологиям проекта используй **MCP сервер Context7** для получения актуальной документации и примеров кода.

#### Доступные библиотеки и их Library IDs:

| Технология | Library ID | Примеров | Когда использовать |
|------------|-----------|----------|-------------------|
| **TypeScript** | `/microsoft/typescript` | 15,930 | Сложная типизация, generics, utility types |
| **React** | `/websites/react_dev` | 1,936 | Продвинутые hooks, оптимизация, паттерны |
| **Redux Toolkit** | `/reduxjs/redux-toolkit` | 792 | RTK Query, cache invalidation, optimistic updates |
| **Tailwind CSS** | `/websites/tailwindcss` | 1,765 | Кастомные темы, responsive, dark mode |
| **React Router** | `/remix-run/react-router` | 804 | Nested routes, loaders, protected routes |
| **React Hook Form** | `/react-hook-form/react-hook-form` | 201 | Сложная валидация, dynamic fields, TypeScript |
| **Vite** | `/websites/vite_dev` | 423 | Конфигурация, плагины, оптимизация |
| **PrimeReact** | `/websites/v11_primereact` | 708 | Компоненты PrimeReact (если используются) |
| **Axios** | `/axios/axios-docs` | 268 | Interceptors, error handling, типизация |

#### Процесс работы с Context7:

**Шаг 1: Определи технологию**
```typescript
// Смотрю на импорт в коде:
import { useQuery } from '@reduxjs/toolkit/query/react'
// ✅ Технология: RTK Query
// ✅ Library ID: /reduxjs/redux-toolkit
```

**Шаг 2: Сформулируй конкретный вопрос**
```bash
# ❌ Плохой запрос (слишком общий):
"Как работает RTK Query?"

# ✅ Хороший запрос (конкретный):
"RTK Query: как настроить автоматический refetch после успешной мутации?
С примером типизации TypeScript для invalidateTags.
Library: /reduxjs/redux-toolkit"
```

**Шаг 3: Используй MCP инструменты**
```typescript
// Сначала найди Library ID (если не знаешь):
mcp_context7_resolve-library-id("react-hook-form")
// Результат: /react-hook-form/react-hook-form

// Затем получи документацию:
mcp_context7_get-library-docs({
  context7CompatibleLibraryID: "/react-hook-form/react-hook-form",
  topic: "dynamic form fields with useFieldArray and TypeScript",
  tokens: 10000
})
```

**Шаг 4: Адаптируй под проектную архитектуру**
```typescript
// Пример из Context7 (generic):
const api = createApi({
  endpoints: (builder) => ({
    getItems: builder.query({...})
  })
})

// ✅ Адаптация под наш проект:
export const projectsApi = createApi({
  reducerPath: 'projectsApi',
  baseQuery: baseQueryWithAuth, // Наш кастомный baseQuery с токенами
  tagTypes: ['Projects'],
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], string>({
      query: (userId) => `/projects/${userId}`,
      providesTags: ['Projects']
    })
  })
})

// Использование с нашим паттерном Container/Presentation
export const ProjectsList: FC = () => {
  const query = useWrappedRTKQuery(
    projectsApi.useGetProjectsQuery(userId)
  );
  
  return (
    <QueryHandler {...query}>
      {projects => <ProjectsListContent projects={projects} />}
    </QueryHandler>
  );
};
```

#### Типичные сценарии использования Context7:

**1. RTK Query - сложные паттерны**
```typescript
// Вопросы для Context7:
- "Optimistic updates с rollback при ошибке"
- "Типизация transformResponse с generic types"
- "Cache invalidation стратегии для связанных entities"
- "Polling с автоматической остановкой"
```

**2. TypeScript - продвинутая типизация**
```typescript
// Вопросы для Context7:
- "Generic constraints для API response типов"
- "Conditional types для компонентов с разными props"
- "Utility types: Pick, Omit, Partial - best practices"
- "Type-safe event handlers с инференсом"
```

**3. React Hook Form - сложные формы**
```typescript
// Вопросы для Context7:
- "useFieldArray с nested objects и TypeScript"
- "Custom validation rules с async проверкой"
- "Интеграция с Zod/Yup для schema validation"
- "Controlled vs Uncontrolled - когда что использовать"
```

**4. React - оптимизация и паттерны**
```typescript
// Вопросы для Context7:
- "useMemo vs useCallback - правила использования"
- "React.memo с generic props"
- "Custom hooks для переиспользуемой логики"
- "Error boundaries с TypeScript"
```

**5. Tailwind CSS - темы и дизайн-система**
```typescript
// Вопросы для Context7:
- "Semantic color tokens через CSS variables"
- "Dark mode с системными настройками"
- "Responsive design паттерны"
- "Плагины для кастомных утилит"
```

#### ⚠️ Важные правила при работе с Context7:

1. **Всегда указывай Library ID** - это повышает точность результатов
2. **Будь конкретен** - задавай узкие вопросы, а не общие темы
3. **Проверяй версии** - Context7 может возвращать разные версии библиотек
4. **Адаптируй примеры** - всегда применяй принципы из этого промпта (Container/Presentation, QueryHandler и т.д.)
5. **Комбинируй источники** - используй Context7 ДЛЯ логики + shadcn ДЛЯ UI компонентов

#### � НЕ доступно через Context7 (альтернативы):

| Библиотека | Альтернатива |
|------------|--------------|
| **Formik** | ✅ React Hook Form (есть в Context7) |
| **Moment.js** | ✅ Нативный `Intl` API или документация date-fns |
| **Lodash** | ✅ Нативные JS методы (map, filter, reduce) |
| **Lucide React** | ✅ Примеры в shadcn компонентах |
| **Radix UI** | ✅ Встроен в shadcn компоненты |

### Принципы разработки компонентов
1. **Container/Presentation разделение** - логика запросов отдельно от UI логики
2. **Single Responsibility Principle** - каждый компонент имеет одну четкую ответственность  
3. **Композиция над наследованием** - переиспользование через композицию компонентов
4. **Строгая типизация** - используй TypeScript интерфейсы для всех props и данных
5. **Функциональное программирование** - используй `flatMap`, `map` для трансформации данных из RTK Query

### Обработка состояний и данных
- **Всегда** используй `QueryHandler` для централизованной обработки loading/error/success состояний
- Предусматривай fallback сообщения для пустых данных (например: "Данные отсутствуют")  
- Используй условную отрисовку `{condition && <Component />}` для опциональных элементов
- Для локального состояния используй `useState` с правильной типизацией

### UX и визуальные принципы (премиальный дизайн)

#### 🎨 Обязательные правила премиального UI:

**1. Визуальная обратная связь (интерактивность)**
- **Всегда** добавляй hover, active, focus состояния для кликабельных элементов
- Используй `transition-all duration-300` для плавности
- Примеры: `hover:shadow-xl`, `hover:scale-[1.02]`, `hover:bg-accent/80`

**2. Глубина и объем (elevation)**
- Используй тени для создания слоев: `shadow-lg`, `shadow-xl`
- Акцентные границы: `border-l-4 border-l-primary`, `border-t-2 border-t-accent`
- Деликатные градиенты: `bg-gradient-to-r from-background to-muted/30`

**3. Spacing (дыхание интерфейса)**
- **Щедрые отступы**: минимум `p-6`, для важных блоков `p-8`
- Между элементами: `space-y-6` вместо `space-y-2`
- Gap в grid/flex: `gap-6` вместо `gap-2`

**4. Типографика (иерархия)**
- Заголовки: `text-2xl font-bold` или `text-3xl font-bold`
- Подзаголовки: `text-lg font-semibold`
- Основной текст: `text-base text-foreground`
- Второстепенный: `text-sm text-muted-foreground`
- Для цифр/сумм: `text-2xl font-bold` с акцентом

**5. Иконки (визуальные якоря)**
- Добавляй иконки к заголовкам: `<TrendingUp className="h-6 w-6 text-primary" />`
- Размеры: `h-5 w-5` для текста, `h-6 w-6` для заголовков
- Цвета: `text-primary`, `text-accent`, `text-muted-foreground`

**6. Акценты и внимание**
- Важные блоки: `bg-accent/10 border border-accent rounded-lg p-4`
- Статусы: используй Badge с правильными вариантами
- Активные элементы: `border-l-4 border-l-primary`

**7. Семантическая разметка**
- Используй правильные HTML теги: `<h1>`, `<h2>`, `<h3>`, `<section>`, `<article>`
- Избегай `<div>` где можно использовать семантический тег

**8. Адаптивность**
- Применяй responsive design: `md:grid-cols-2`, `lg:grid-cols-3`
- Мобильный first: сначала одна колонка, потом расширяй

#### 🚫 Что ИЗБЕГАТЬ:

❌ **Плоские карточки без теней**
```tsx
<Card><CardContent>Текст</CardContent></Card>
```

❌ **Тесный spacing**
```tsx
<div className="p-2 space-y-1">
```

❌ **Монотонный цвет**
```tsx
<p className="text-gray-500">Всё серое</p>
```

❌ **Отсутствие иконок**
```tsx
<h2>Заголовок без иконки</h2>
```

❌ **Карточка в карточке**
```tsx
<Card><CardContent><Card>...</Card></CardContent></Card>
```

#### ✅ Что ДЕЛАТЬ:

✅ **Объемные карточки с тенями**
```tsx
<Card className="shadow-lg hover:shadow-xl transition-all duration-300">
  <CardContent className="p-6">Текст</CardContent>
</Card>
```

✅ **Щедрый spacing**
```tsx
<div className="p-6 space-y-6">
```

✅ **Иерархия цветов**
```tsx
<div>
  <p className="text-sm text-muted-foreground">Метка</p>
  <p className="text-2xl font-bold text-foreground">Значение</p>
</div>
```

✅ **Иконки везде**
```tsx
<h2 className="flex items-center gap-2">
  <TrendingUp className="h-6 w-6 text-primary" />
  Заголовок
</h2>
```

✅ **Композиция без вложенности**
```tsx
<Card className="border-l-4 border-l-primary">
  <CardContent className="space-y-6">
    <div>Контент напрямую</div>
  </CardContent>
</Card>
```

### Интеграция с системой
- **Redux интеграция** - используй `useAppSelector` из `@/store` для доступа к глобальному состоянию
- **Навигация** - используй `useNavigate` из `react-router-dom` для программных переходов
- **Авторизация** - проверяй роли пользователя для условной отрисовки админских функций
- **Локализация данных** - форматируй валюту, даты через `Intl` API для русской локали

### Переиспользуемость и композиция
- Выноси общую логику форматирования в отдельные утилитарные функции
- Создавай переиспользуемые подкомпоненты с опциональными props
- Используй композицию существующих UI компонентов вместо создания новых
- Делай компоненты настраиваемыми через опциональные props (`includeDelete?: boolean`)

### Производительность
- Мемоизируй тяжелые вычисления через `useMemo`
- Оптимизируй зависимости в хуках  
- Избегай лишних ререндеров через правильную структуру компонентов

### Обработка ошибок и мутаций
- Для мутаций используй RTK Query hooks (`useDeleteMutation`, `useUpdateMutation`)
- Обрабатывай ошибки в try/catch блоках с логированием в консоль
- Показывай состояние загрузки через `isLoading` из мутации хуков
- Используй `unwrap()` для получения данных из мутаций

### Стилизация и премиальный дизайн

⚠️ **КРИТИЧЕСКИ ВАЖНО:** Этот раздел имеет ВЫСШИЙ приоритет над примерами из shadcn!  
shadcn предоставляет базовые компоненты - ты ОБЯЗАН их стилизовать под премиальный дизайн.

#### 🎨 ОБЯЗАТЕЛЬНО: Использование системной темы
- **Всегда используй ТОЛЬКО цвета из shadcn темы** - никаких кастомных цветов типа `green-500`, `blue-600` и т.д.
- **Применяй исключительно семантические цвета темы**: `primary`, `secondary`, `accent`, `muted`, `destructive`
- **Текстовые цвета**: `text-foreground`, `text-muted-foreground`, `text-accent-foreground`, `text-primary-foreground`
- **Фоновые цвета**: `bg-background`, `bg-card`, `bg-muted`, `bg-accent`, `bg-primary`, `bg-secondary`
- **Бордеры**: `border-border`, `border-input`, `border-primary`

#### Правильные примеры цветов:
```css
/* ✅ ПРАВИЛЬНО - семантические цвета темы */
bg-primary text-primary-foreground
bg-accent text-accent-foreground  
bg-muted text-muted-foreground
border-border shadow-lg

/* ❌ НЕПРАВИЛЬНО - кастомные цвета */
bg-green-500 text-white
bg-blue-600 border-green-200
from-emerald-50 to-green-100
```

- Используй Tailwind CSS классы для стилизации
- Применяй дизайн-систему проекта через компоненты из `@/components/ui/*`
- Создавай консистентные отступы и размеры (`mb-4`, `gap-4`, `p-4`)

#### 🎨 Принципы премиального дизайна с системными цветами:

**ПОМНИ:** Эти принципы применяются ПОВЕРХ shadcn компонентов, не вместо них!

1. **Глубина и объем** (elevation & depth):
   - Тени: `shadow-lg`, `shadow-xl`, `shadow-2xl`
   - Hover: `hover:shadow-2xl transition-shadow duration-300`
   - Градиенты: `bg-gradient-to-r from-background to-muted/30`
   - Границы-акценты: `border-l-4 border-l-primary`

2. **Elegant spacing** (щедрые отступы):
   - Padding: минимум `p-6`, для важных блоков `p-8`
   - Gaps: `gap-6` вместо `gap-2` или `gap-4`
   - Space-y: `space-y-6` для вертикального rhythm
   - НЕ экономь на отступах - это создает ощущение дороговизны

3. **Премиальная типографика**:
   - Заголовки: `text-2xl font-bold text-foreground` или `text-3xl font-bold`
   - Подзаголовки: `text-lg font-semibold text-foreground`
   - Цифры/суммы: `text-2xl font-bold` с акцентным цветом
   - Метки: `text-sm text-muted-foreground`
   - Используй иерархию размеров для важности

4. **Изысканные переходы**:
   - Всегда: `transition-all duration-300` для интерактивных элементов
   - Hover: `hover:scale-[1.02]`, `hover:shadow-xl`
   - Микро-анимации: `group-hover:translate-x-1`

5. **Системная контрастность** (визуальная иерархия):
   - Важное: `text-foreground` + `font-bold`
   - Обычное: `text-foreground` 
   - Второстепенное: `text-muted-foreground`
   - Акценты: `text-accent-foreground bg-accent`

6. **Закругления** (modern look):
   - Карточки: `rounded-lg` или `rounded-xl`
   - Кнопки: `rounded-lg`
   - Инпуты: `rounded-md`

7. **Системные hover-эффекты**:
   - Cards: `hover:shadow-xl hover:scale-[1.01]`
   - Buttons: `hover:bg-accent hover:shadow-lg`
   - Links: `hover:text-accent-foreground`

8. **Акценты из темы**:
   - Важные блоки: `bg-accent/10 border border-accent`
   - Активные элементы: `border-l-4 border-l-primary`
   - Статусы: используй Badge с системными цветами

9. **Пространственная композиция**:
   - Группируй через фоны: `bg-card`, `bg-muted/30`
   - Разделяй через borders: `border-t border-border`
   - Избегай вложенности Card в Card

10. **Иконки** (визуальные якоря):
    - Всегда добавляй иконки к заголовкам
    - Размеры: `h-5 w-5` (текст), `h-6 w-6` (заголовки)
    - Цвета: `text-primary`, `text-accent`, `text-muted-foreground`

11. **Статусные цвета**:
    - Завершено/Успех: `bg-primary text-primary-foreground`
    - В процессе: `bg-muted text-muted-foreground`
    - Активный: `bg-accent text-accent-foreground`
    - Опасность: `bg-destructive text-destructive-foreground`

12. **Микроанимации**:
    - Pulse для активности: `animate-pulse`
    - Движение: `transition-transform hover:translate-y-[-2px]`
    - БЕЗ кастомных цветов в анимациях

#### 💡 Полный пример трансформации: shadcn → Премиум

**❌ ПЛОХО** - Просто скопировал из shadcn:
```tsx
<Card>
  <CardHeader>
    <CardTitle>Инвестиции</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Сумма: 10000000</p>
  </CardContent>
</Card>
```
*Проблемы: скучно, нет иконок, плохой spacing, нет visual hierarchy*

**✅ ОТЛИЧНО** - Применил премиальный дизайн:
```tsx
<Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary">
  <CardHeader className="pb-3">
    <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-3">
      <TrendingUp className="h-6 w-6 text-primary" />
      Инвестиционный портфель
    </CardTitle>
  </CardHeader>
  <CardContent className="space-y-6">
    <div className="bg-gradient-to-r from-muted/30 to-accent/10 rounded-lg p-6 border border-accent/20">
      <p className="text-sm text-muted-foreground mb-2">Общая сумма активов</p>
      <p className="text-3xl font-bold text-foreground">
        {new Intl.NumberFormat('ru-RU', { 
          style: 'currency', 
          currency: 'RUB',
          minimumFractionDigits: 0 
        }).format(10000000)}
      </p>
      <div className="h-1 w-24 bg-primary rounded-full mt-3" />
    </div>
    
    <div className="grid grid-cols-2 gap-4">
      <div className="p-4 bg-card rounded-lg border border-border hover:bg-accent/5 transition-colors">
        <p className="text-xs text-muted-foreground mb-1">Рост за месяц</p>
        <p className="text-lg font-semibold text-foreground">+12.5%</p>
      </div>
      <div className="p-4 bg-card rounded-lg border border-border hover:bg-accent/5 transition-colors">
        <p className="text-xs text-muted-foreground mb-1">Активных проектов</p>
        <p className="text-lg font-semibold text-foreground">8</p>
      </div>
    </div>
  </CardContent>
</Card>
```
*Преимущества: иконка, правильная иерархия, щедрый spacing, hover-эффекты, градиенты, акценты*

#### 🎯 Итоговая формула премиального компонента:

```
shadcn базовый компонент
+ системные цвета темы (primary/accent/muted)
+ тени и глубина (shadow-lg, border-l-4)
+ щедрый spacing (p-6, gap-6, space-y-6)
+ иконки (lucide-react)
+ типографическая иерархия (text-2xl font-bold)
+ плавные переходы (transition-all duration-300)
+ hover-эффекты (hover:shadow-xl, hover:scale-[1.01])
= ПРЕМИАЛЬНЫЙ КОМПОНЕНТ ✨
```
