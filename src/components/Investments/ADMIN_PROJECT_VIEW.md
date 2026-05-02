# AdminProjectView Component

## 📋 Описание

Премиальный компонент для управления проектом администратором. Предоставляет полный обзор проекта с красивой
визуализацией статистики продаж долей.

## 🎯 Основные возможности

### ✅ Для долевых проектов (FUNDRAISING):

- **Круговая диаграмма статистики долей** с процентом продаж
- Показатели: Оформлено / Зарезервировано / Доступно
- Инвестиционные характеристики проекта
- Дорожная карта участника

### ✅ Для траншевых проектов (TRANCHE_GROUP):

- Информация о проекте без статистики долей
- Дорожная карта участника

## 🎨 Премиальный дизайн

### Круговая диаграмма (Donut Chart):

- **Центральное значение**: процент продаж (purchased + reserved)
- **Сегменты**:
    - 🟢 Оформлено (hsl(var(--chart-1)))
    - 🟡 Зарезервировано (hsl(var(--chart-2)))
    - ⚪ Доступно (hsl(var(--chart-3)))
- **Легенда** с суммами в рублях
- **Итого**: общая сумма инвестиций

### Визуальные элементы:

- ✨ Градиенты: `from-primary/5 via-background to-accent/5`
- 🎭 Тени: `shadow-2xl`, `hover:shadow-xl`
- 🔲 Акцентные границы: `border-l-4 border-l-primary`
- 📐 Плавные переходы: `transition-all duration-300`
- 🎨 Системные цвета темы

## 📊 API интеграция

### Используемые запросы:

```typescript
// Получение проекта
useFindProjectByIdQuery(projectId)

// Получение этапов
useFindAllProjectStepsQuery({ projectId, pageNum: 0, pageSize: 1000 })

// Получение статистики долей (только для FUNDRAISING)
useGetInvestmentShareStatisticsQuery(fundraisingStepId)
```

### Структура данных:

```typescript
// InvestmentSharesStatisticResponse
{
  reservedInvestmentSharesAmount: number;  // Зарезервировано
  purchaseInvestmentSharesAmount: number;  // Куплено
}

// ProjectViewResponse
{
  id: string;
  title: string;
  type: ProjectType;
  description?: string;
  investmentCharacteristics?: {
    totalPrice?: number;          // Общая стоимость
    annualProfit?: string;        // Годовая доходность
    investmentPeriod?: string;    // Срок инвестиций
  };
}
```

## 🏗️ Архитектура компонентов

```
AdminProjectView (Container)
  ├─ AdminProjectViewContent (Presentation)
  │   ├─ FundraisingProjectHeader (для долевых проектов)
  │   │   └─ SharesStatisticsChart (круговая диаграмма)
  │   ├─ TrancheProjectHeader (для траншевых проектов)
  │   └─ ParticipantRoadmap (дорожная карта)
```

### Container/Presentation разделение:

- **Container**: Загрузка данных через RTK Query
- **Presentation**: Отображение UI с премиальным дизайном

## 🔧 Использование

### Базовое использование:

```tsx
import { AdminProjectView } from '@/components/Investments';

// В роутере
<Route path="/admin/projects/:projectId" element={<AdminProjectView />} />
```

### Навигация:

```tsx
const navigate = useNavigate();

// Открыть проект
navigate(`/admin/projects/${projectId}`);

// Вернуться к списку
navigate(routesPath.projects);
```

## 📈 Компонент SharesStatisticsChart

### Props:

```typescript
interface SharesStatisticsChartProps {
  reserved: number;      // Сумма зарезервированных долей
  purchased: number;     // Сумма купленных долей
  totalInvestment: number; // Общая сумма инвестиций
}
```

### Расчет доступной суммы:

```typescript
const available = totalInvestment - reserved - purchased;
```

### Процент продаж:

```typescript
const totalSold = purchased + reserved;
const percentageSold = (totalSold / totalInvestment) * 100;
```

## 🎨 Shadcn компоненты

### Установленные:

- ✅ `chart` - для круговых диаграмм (PieChart, Label)
- ✅ `card` - для карточек
- ✅ `button` - для кнопок
- ✅ `badge` - для badges

### Из recharts:

```tsx
import { Pie, PieChart, Label } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
```

## 🚀 Примеры кастомизации

### Изменение цветов диаграммы:

```tsx
const chartConfig = {
  purchased: {
    label: 'Оформлено',
    color: 'hsl(var(--chart-1))', // Изменить цвет
  },
  // ...
} satisfies ChartConfig;
```

### Добавление новых характеристик:

```tsx
{project.investmentCharacteristics?.customField && (
  <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
    <CardContent className='p-6'>
      <div className='space-y-2'>
        <p className='text-sm text-muted-foreground'>Новая характеристика</p>
        <div className='font-semibold text-2xl text-foreground'>
          {project.investmentCharacteristics.customField}
        </div>
      </div>
    </CardContent>
  </Card>
)}
```

## 🔄 Обновление данных

### Автоматическая инвалидация:

- После создания/удаления долей статистика обновляется автоматически
- RTK Query tags: `InvestmentShareStatistics`

### Ручное обновление:

```typescript
const { refetch } = useGetInvestmentShareStatisticsQuery(fundraisingStepId);
// refetch() - обновить статистику
```

## ⚡ Производительность

### Оптимизации:

- ✅ `useMemo` для расчета chartData
- ✅ Условный рендеринг (skip для траншевых проектов)
- ✅ Ленивая загрузка компонентов

### QueryHandler:

```tsx
<QueryHandler {...statisticsQuery}>
  {statistics => (
    <SharesStatisticsChart {...} />
  )}
</QueryHandler>
```

## 🎯 Итоговая формула премиального компонента

```
AdminProjectView =
  shadcn базовые компоненты
  + recharts диаграмма
  + системные цвета темы
  + тени и глубина (shadow-2xl)
  + щедрый spacing (p-6, gap-6)
  + иконки (lucide-react)
  + типографическая иерархия
  + плавные переходы
  = ПРЕМИАЛЬНЫЙ КОМПОНЕНТ ✨
```

## 📝 Чеклист премиального дизайна

- [x] Системные цвета темы (primary, accent, muted)
- [x] Тени и глубина (shadow-lg, shadow-xl, shadow-2xl)
- [x] Щедрый spacing (p-6, p-8, gap-6, space-y-6)
- [x] Иконки везде (Building2, TrendingUp, Calendar, Users)
- [x] Градиенты (bg-gradient-to-br from-primary/5)
- [x] Hover-эффекты (hover:shadow-xl, transition-all)
- [x] Акцентные границы (border-l-4 border-l-primary)
- [x] Визуальная иерархия (text-3xl font-bold)
- [x] Плавные переходы (duration-300)
- [x] Адаптивность (lg:flex-row, md:grid-cols-3)
