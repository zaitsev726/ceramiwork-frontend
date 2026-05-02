# Примеры использования AdminProjectView

## 1. Интеграция в роутер

```tsx
// src/routes/index.tsx
import {AdminProjectView} from '@/components/Investments';

export const adminRoutes = [
    {
        path: '/admin/projects/:projectId',
        element: <AdminProjectView/>,
    },
];
```

## 2. Навигация из списка проектов

```tsx
// ProjectsList.tsx
import {useNavigate} from 'react-router-dom';
import {Button} from '@/components/ui/button';

const ProjectCard = ({project}) => {
    const navigate = useNavigate();

    return (
        <Card>
            <CardHeader>
                <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent>
                <Button onClick={() => navigate(`/admin/projects/${project.id}`)}>
                    Управление проектом
                </Button>
            </CardContent>
        </Card>
    );
};
```

## 3. Кастомизация круговой диаграммы

### Изменение цветовой схемы:

```tsx
// Создать кастомную версию SharesStatisticsChart
const CustomSharesChart: FC<SharesStatisticsChartProps> = ({reserved, purchased, totalInvestment}) => {
    const chartConfig = {
        purchased: {
            label: 'Продано',
            color: 'hsl(142, 76%, 36%)', // Зеленый
        },
        reserved: {
            label: 'В резерве',
            color: 'hsl(48, 96%, 53%)', // Желтый
        },
        available: {
            label: 'Свободно',
            color: 'hsl(240, 6%, 90%)', // Светло-серый
        },
    } satisfies ChartConfig;

    // ... остальной код
};
```

### Добавление анимации:

```tsx
<Pie
    data={chartData}
    dataKey='value'
    nameKey='name'
    innerRadius={60}
    strokeWidth={2}
    // Добавить анимацию
    animationBegin={0}
    animationDuration={800}
    animationEasing='ease-out'>
    {/* ... */}
</Pie>
```

## 4. Расширение функциональности

### Добавление экспорта статистики:

```tsx
const FundraisingProjectHeader = ({project, steps, fundraisingStepId}) => {
    const statisticsQuery = useWrappedRTKQuery(
        useGetInvestmentShareStatisticsQuery(fundraisingStepId)
    );

    const handleExportStats = () => {
        if (!statisticsQuery.data) return;

        const stats = statisticsQuery.data;
        const csvContent = `
Статус,Сумма
Оформлено,${stats.purchaseInvestmentSharesAmount}
Зарезервировано,${stats.reservedInvestmentSharesAmount}
Доступно,${totalInvestment - stats.purchaseInvestmentSharesAmount - stats.reservedInvestmentSharesAmount}
    `.trim();

        const blob = new Blob([csvContent], {type: 'text/csv'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `статистика-${project.title}.csv`;
        link.click();
    };

    return (
        <Card>
            <CardHeader>
                {/* ... */}
                <Button onClick={handleExportStats} variant='outline' size='sm'>
                    <Download className='h-4 w-4 mr-2'/>
                    Экспорт статистики
                </Button>
            </CardHeader>
            {/* ... */}
        </Card>
    );
};
```

### Добавление фильтров по времени:

```tsx
const SharesStatisticsChartWithFilters: FC = () => {
    const [period, setPeriod] = useState<'week' | 'month' | 'year'>('month');

    // Получить статистику с учетом периода
    const statisticsQuery = useWrappedRTKQuery(
        useGetInvestmentShareStatisticsQuery({
            stepId: fundraisingStepId,
            period, // Если API поддерживает
        })
    );

    return (
        <Card>
            <CardHeader>
                <div className='flex items-center justify-between'>
                    <CardTitle>Статистика продаж</CardTitle>

                    <Tabs value={period} onValueChange={(v) => setPeriod(v as any)}>
                        <TabsList>
                            <TabsTrigger value='week'>Неделя</TabsTrigger>
                            <TabsTrigger value='month'>Месяц</TabsTrigger>
                            <TabsTrigger value='year'>Год</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
            </CardHeader>
            {/* ... диаграмма */}
        </Card>
    );
};
```

## 5. Интеграция с уведомлениями

### Показ тостов при изменении статистики:

```tsx
import {useToast} from '@/components/ui/use-toast';
import {useEffect} from 'react';

const AdminProjectViewContent = ({project, steps}) => {
    const {toast} = useToast();
    const fundraisingStepId = steps[0]?.id;

    const statisticsQuery = useWrappedRTKQuery(
        useGetInvestmentShareStatisticsQuery(fundraisingStepId)
    );

    const prevStats = useRef(statisticsQuery.data);

    useEffect(() => {
        if (!statisticsQuery.data || !prevStats.current) {
            prevStats.current = statisticsQuery.data;
            return;
        }

        // Проверяем изменения
        const prev = prevStats.current;
        const curr = statisticsQuery.data;

        if (curr.purchaseInvestmentSharesAmount > prev.purchaseInvestmentSharesAmount) {
            const diff = curr.purchaseInvestmentSharesAmount - prev.purchaseInvestmentSharesAmount;

            toast({
                title: '🎉 Новая продажа!',
                description: `Оформлено долей на сумму ${formatCurrency(diff)}`,
                variant: 'default',
            });
        }

        prevStats.current = curr;
    }, [statisticsQuery.data]);

    // ... рендер
};
```

## 6. Добавление метрик производительности

### Tracking времени загрузки:

```tsx
const AdminProjectView = () => {
    const startTime = useRef(Date.now());

    const projectQuery = useWrappedRTKQuery(useFindProjectByIdQuery(projectId));

    useEffect(() => {
        if (projectQuery.isSuccess) {
            const loadTime = Date.now() - startTime.current;

            // Отправить метрику в аналитику
            analytics.track('AdminProjectView.Loaded', {
                projectId,
                loadTimeMs: loadTime,
            });

            if (loadTime > 3000) {
                console.warn(`AdminProjectView загрузка заняла ${loadTime}ms`);
            }
        }
    }, [projectQuery.isSuccess]);

    // ... остальной код
};
```

## 7. Кастомные карточки характеристик

### Создание переиспользуемого компонента:

```tsx
const CharacteristicCard: FC<{
    icon: LucideIcon;
    label: string;
    value: string | number;
    color?: 'primary' | 'accent' | 'muted';
}> = ({icon: Icon, label, value, color = 'primary'}) => {
    const colorClasses = {
        primary: 'border-l-primary bg-primary/10 text-primary',
        accent: 'border-l-accent bg-accent/10 text-accent',
        muted: 'border-l-muted bg-muted/10 text-muted-foreground',
    };

    return (
        <Card className={`shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 ${colorClasses[color]}`}>
            <CardContent className='p-6'>
                <div className='space-y-2'>
                    <div className='flex items-center gap-2'>
                        <Icon className={`h-4 w-4 ${colorClasses[color].split(' ')[2]}`}/>
                        <p className='text-sm text-muted-foreground'>{label}</p>
                    </div>
                    <div className='font-semibold text-2xl text-foreground'>{value}</div>
                </div>
            </CardContent>
        </Card>
    );
};

// Использование:
<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
    <CharacteristicCard
        icon={RussianRuble}
        label='Общая сумма'
        value={formatCurrency(totalPrice)}
        color='primary'
    />
    <CharacteristicCard
        icon={Percent}
        label='Доходность'
        value={`${annualProfit}%`}
        color='accent'
    />
    <CharacteristicCard
        icon={Calendar}
        label='Срок инвестиций'
        value={investmentPeriod}
        color='muted'
    />
</div>
```

## 8. Реализация прав доступа

### Проверка роли администратора:

```tsx
import {useAppSelector} from '@/store';
import {Roles} from '@/store/auth/types';
import {Navigate} from 'react-router-dom';

export const AdminProjectView: FC = () => {
    const {authUserPreview} = useAppSelector(state => state.auth);

    // Проверка прав доступа
    if (authUserPreview.roles !== Roles.ADMIN) {
        return <Navigate to='/unauthorized' replace/>;
    }

    // ... остальной код
};
```

### Условное отображение функций:

```tsx
const AdminProjectViewContent = ({project, steps}) => {
    const {authUserPreview} = useAppSelector(state => state.auth);
    const canManageShares = authUserPreview.roles === Roles.ADMIN;

    return (
        <div>
            {/* Статистика - только для админов */}
            {canManageShares && (
                <SharesStatisticsChart {...} />
            )}

            {/* Дорожная карта - для всех */}
            <ParticipantRoadmap projectId={project.id}/>
        </div>
    );
};
```

## 9. Оптимизация производительности

### Мемоизация тяжелых вычислений:

```tsx
const SharesStatisticsChart: FC<SharesStatisticsChartProps> = ({
                                                                   reserved,
                                                                   purchased,
                                                                   totalInvestment
                                                               }) => {
    // Мемоизация расчетов
    const statistics = useMemo(() => {
        const available = totalInvestment - reserved - purchased;
        const totalSold = purchased + reserved;
        const percentageSold = totalInvestment > 0
            ? Math.round((totalSold / totalInvestment) * 100)
            : 0;

        return {available, totalSold, percentageSold};
    }, [reserved, purchased, totalInvestment]);

    // Мемоизация данных диаграммы
    const chartData = useMemo(() => {
        const data = [];

        if (purchased > 0) {
            data.push({name: 'Оформлено', value: purchased, fill: 'hsl(var(--chart-1))'});
        }

        if (reserved > 0) {
            data.push({name: 'Зарезервировано', value: reserved, fill: 'hsl(var(--chart-2))'});
        }

        if (statistics.available > 0) {
            data.push({name: 'Доступно', value: statistics.available, fill: 'hsl(var(--chart-3))'});
        }

        return data;
    }, [purchased, reserved, statistics.available]);

    // ... рендер
};
```

## 10. Тестирование компонента

### Unit тесты:

```tsx
import {render, screen} from '@testing-library/react';
import {SharesStatisticsChart} from './AdminProjectView';

describe('SharesStatisticsChart', () => {
    it('должен показать правильный процент продаж', () => {
        render(
            <SharesStatisticsChart
                reserved={300000}
                purchased={700000}
                totalInvestment={1000000}
            />
        );

        // Проверяем процент (700000 + 300000) / 1000000 = 100%
        expect(screen.getByText('100%')).toBeInTheDocument();
        expect(screen.getByText('продано')).toBeInTheDocument();
    });

    it('должен показать легенду с правильными суммами', () => {
        render(
            <SharesStatisticsChart
                reserved={300000}
                purchased={700000}
                totalInvestment={1000000}
            />
        );

        expect(screen.getByText('700 000 ₽')).toBeInTheDocument(); // Оформлено
        expect(screen.getByText('300 000 ₽')).toBeInTheDocument(); // Зарезервировано
    });
});
```

### Integration тесты:

```tsx
import {renderWithProviders} from '@/test/utils';
import {AdminProjectView} from './AdminProjectView';

describe('AdminProjectView Integration', () => {
    it('должен загрузить проект и статистику', async () => {
        const {findByText} = renderWithProviders(
            <AdminProjectView/>,
            {
                preloadedState: {
                    router: {params: {projectId: '123'}}
                }
            }
        );

        // Ждем загрузки названия проекта
        expect(await findByText('Тестовый проект')).toBeInTheDocument();

        // Проверяем наличие дорожной карты
        expect(await findByText('Дорожная карта проекта')).toBeInTheDocument();
    });
});
```
