# Investments - Компоненты для инвесторов

Модуль для управления инвестиционным портфелем инвестора.

## 📁 Структура

```
Investments/
├── InvestorDashboard.tsx      # Главная страница портфеля инвестора
├── InvestorProjectView.tsx    # Страница просмотра проекта инвестора
├── index.ts                   # Экспорты компонентов
└── README.md                  # Документация
```

## 🎯 Компоненты

### InvestorDashboard

**Назначение**: Главная страница портфеля инвестора со списком всех проектов.

**Архитектура**: Container/Presentation

**Используемые API**:

- `useFindAllInvestmentSharesQuery` - получение долей инвестора
- `useFindAllProjectsQuery` - получение всех проектов

**Функциональность**:

- ✅ Статистика: общая сумма инвестиций, количество проектов, средняя доходность
- ✅ Список проектов с участием инвестора
- ✅ Информация о долях в каждом проекте
- ✅ Навигация к детальному просмотру проекта
- ⚠️ **ВРЕМЕННОЕ РЕШЕНИЕ**: Фильтрация проектов через получение всех долей + всех проектов

**TODOs**:

```typescript
// TODO: Заменить на useGetInvestorProjectsQuery() когда будет доступен
// TODO: Добавить projectId в InvestmentShareViewPreview
// TODO: Получить реальную среднюю доходность из API
```

**Пример использования**:

```tsx
import { InvestorDashboard } from '@/components/Investments';

// В роутере
<Route path="/investments" element={<InvestorDashboard />} />
```

### InvestorProjectView

**Назначение**: Детальная страница проекта для инвестора.

**Архитектура**: Container/Presentation

**Используемые API**:

- `useFindProjectByIdQuery` - получение данных проекта
- `useFindAllInvestmentSharesQuery` - получение долей инвестора

**Используемые компоненты**:

- `ProjectConstructionProgress` - ход строительства проекта
- `ParticipantRoadmap` - интерактивная дорожная карта участника

**Разделы страницы** (в виде табов):

1. **Информация о проекте** (всегда видна):
    - Название и описание
    - Инвестиционные характеристики (срок, доходность, стоимость)
    - Статистика инвестора (сумма вложений, доля в проекте)

2. **Tabs навигация** (горизонтальное меню - 4 таба):

   **Таб "Ход строительства"** (ProjectConstructionProgress):
    - Дорожная карта с этапами
    - Фотографии прогресса
    - Статусы завершения

   **Таб "Дорожная карта"** (ParticipantRoadmap):
    - Интерактивная дорожная карта в режиме участника
    - Для долевых проектов (FUNDRAISING):
        * Подписание ДДУ
        * Оплата доли
        * Автоматическое завершение
    - Для траншевых проектов (TRANCHE_GROUP):
        * Подписание главного документа
        * Управление траншами
        * Оплата каждого транша
        * Подписание актов приема-передачи
    - Действия для участника (подписание, оплата)

   **Таб "Ваши доли"**:
    - Список всех долей инвестора
    - Статусы каждой доли
    - Информация об участнике
    - ScrollArea для больших списков (h-[600px])

   **Таб "Документы"**:
    - Все документы инвестора
    - Возможность скачивания
    - Привязка к конкретным долям
    - Grid layout для карточек документов

**Premium дизайн** (следуя webcode.prompt.md):

- ✅ Системные цвета (primary/accent/muted)
- ✅ Тени и глубина (shadow-lg, shadow-xl)
- ✅ Градиенты (from-primary/5 to-accent/5)
- ✅ Акцентные границы (border-l-4 border-l-primary)
- ✅ Иконки везде (lucide-react)
- ✅ Щедрый spacing (p-6, gap-6, space-y-8)
- ✅ Плавные переходы (transition-all duration-300)
- ✅ Hover-эффекты (hover:shadow-xl, hover:bg-accent/5)
- ✅ **Tabs навигация**:
    - Горизонтальное меню с 4 равными колонками
    - Активный таб: `bg-background shadow-md`
    - Иконки в каждом табе для визуальной идентификации
    - Плавная анимация переключения (`transition-all duration-300`)
    - Адаптивная высота (py-3)
    - Фон списка табов: `bg-muted/50`
    - **Табы**: Ход строительства, Дорожная карта, Ваши доли, Документы

**Пример использования**:

```tsx
import {InvestorProjectView} from '@/components/Investments';

// В роутере
<Route path="/investments/projects/:projectId" element={<InvestorProjectView/>}/>
```

**Навигация**:

```tsx
// Из InvestorDashboard
navigate(`/investments/projects/${project.id}`)

// Кнопка "Назад"
navigate('/investments')
```

## 🔧 Зависимости

### UI компоненты (shadcn/ui):

- `Card`, `CardHeader`, `CardTitle`, `CardContent`
- `Button`
- `Badge`
- `ScrollArea`
- `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` - для навигации по разделам

### Иконки (lucide-react):

- `ArrowLeft`, `Building2`, `TrendingUp`, `Calendar`
- `Percent`, `DollarSign`, `FileText`, `Download`
- `CheckCircle2`, `Clock`, `Briefcase`, `AlertCircle`
- `Wallet`, `ExternalLink`, `HardHat`, `Map`

### Компоненты проекта:

- `ProjectConstructionProgress` - ход строительства
- `QueryHandler` - обработка состояний загрузки
- `useWrappedRTKQuery` - обертка для RTK Query

## 🎨 Дизайн-система

**Все компоненты следуют принципам из webcode.prompt.md:**

### Цветовая палитра (только системные):

```tsx
// ✅ Правильно
bg-primary text-primary-foreground
bg-accent text-accent-foreground
bg-muted text-muted-foreground
border-primary shadow-lg

// ❌ Неправильно (кастомные цвета)
bg-green-500 text-blue-600
```

### Премиальные паттерны:

```tsx
// 1. Карточки с глубиной
<Card className="shadow-lg hover:shadow-xl transition-all duration-300">

// 2. Акцентные границы
<Card className="border-l-4 border-l-primary">

// 3. Градиенты
<div className="bg-gradient-to-r from-primary/5 to-accent/5">

// 4. Иконки с контекстом
<div className="flex items-center gap-2">
  <DollarSign className="h-4 w-4 text-primary" />
  <span>Сумма инвестиций</span>
</div>

// 5. Hover-эффекты
<div className="hover:bg-accent/5 transition-colors duration-300">
```

## 📊 Статусы долей

```typescript
enum InvestmentShareStatus {
    NEW = 'NEW',                                  // Новая
    WAITING_FOR_SIGNATURE_BY_ADMIN = '...',      // Ожидает подписи админа
    WAITING_FOR_SIGNATURE_BY_CUSTOMER = '...',   // Ожидает вашей подписи
    PURCHASED = 'PURCHASED',                      // Куплено
    RESERVED = 'RESERVED',                        // Зарезервировано
}
```

## 🚀 Roadmap

### ⚠️ Текущие ограничения:

1. **Фильтрация проектов** - временное решение через получение всех долей + всех проектов
2. **Средняя доходность** - захардкожена (11.5%)
3. **Связь stepId → projectId** - отсутствует в типах

### 📋 Planned improvements:

1. Создать API эндпоинт `GET /v1/investors/me/projects`
2. Создать `useGetInvestorProjectsQuery()` hook
3. Добавить `projectId` в `InvestmentShareViewPreview`
4. Реализовать расчет реальной средней доходности
5. Добавить фильтры и сортировку проектов
6. Добавить графики доходности
7. Экспорт портфеля в PDF/Excel

## 🔗 Связанные компоненты

- `ProjectConstructionProgress` - `/src/components/Projects2/overview/common/constructionprogress/`
- `BuyLoanProjectModal` - `/src/components/Projects2/overview/child/loan/`
- `BuyPurchaseAgreementProjectModal` - `/src/components/Projects2/overview/child/purchase/`

## 📝 Примеры

### Получение долей инвестора:

```typescript
const sharesQuery = useWrappedRTKQuery(
  useFindAllInvestmentSharesQuery({
    pageNum: 0,
    pageSize: 100,
  })
);
```

### Форматирование валюты:

```typescript
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  }).format(amount);
};
```

### Расчет доли в проекте:

```typescript
const sharePercentage = (
  (totalInvested / project.investmentCharacteristics.totalPrice) * 100
).toFixed(2);
```
