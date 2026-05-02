import { FC, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { useFindProjectByIdQuery } from '@/clients/projects';
import { ProjectStepType, useFindAllProjectStepsQuery } from '@/clients/projects/steps';
import { useGetInvestmentShareStatisticsQuery } from '@/clients/projects/shares';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { ArrowLeft, Building2, Calendar, Map, Percent, TrendingUp, Users } from 'lucide-react';
import { routesPath } from '@/routes';
import type { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import type { ProjectStepResponse } from '@/clients/projects/steps/dto/response/ProjectStepResponse';
import { Label, Pie, PieChart } from 'recharts';
import { ParticipantRoadmap } from '@/components/Projects2/overview/common/roadmap';

/**
 * Страница управления проектом для администратора
 * Container: получает данные проекта, этапов и статистику долей
 */
export const AdminProjectView: FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  if (!projectId) {
    navigate(routesPath.projects);
    return null;
  }

  const projectQuery = useWrappedRTKQuery(useFindProjectByIdQuery(projectId));

  // Получаем все этапы проекта
  const stepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({
      projectId,
      pageNum: 0,
      pageSize: 1000
    })
  );

  return (
    <div className='min-h-screen bg-background'>
      <div className='container mx-auto p-6 space-y-8 max-w-7xl'>
        {/* Кнопка назад */}
        <Button
          variant='outline'
          onClick={() => navigate(routesPath.projects)}
          className='shadow-md hover:shadow-lg transition-all duration-300'>
          <ArrowLeft className='h-4 w-4 mr-2' />
          Назад к проектам
        </Button>

        <QueryHandler {...projectQuery}>
          {(project: ProjectViewResponse) => (
            <QueryHandler {...stepsQuery}>
              {stepsData => (
                <AdminProjectViewContent 
                  project={project} 
                  steps={stepsData.data}
                />
              )}
            </QueryHandler>
          )}
        </QueryHandler>
      </div>
    </div>
  );
};

interface AdminProjectViewContentProps {
  project: ProjectViewResponse;
  steps: ProjectStepResponse[];
}

/**
 * Presentation: отображение информации о проекте для администратора
 */
const AdminProjectViewContent: FC<AdminProjectViewContentProps> = ({ project, steps }) => {
  // Определяем тип проекта
  const isFundraisingProject = steps.length > 0 && steps[0].type === ProjectStepType.FUNDRAISING;
  
  // Для долевого проекта получаем ID первого этапа (FUNDRAISING)
  const fundraisingStepId = isFundraisingProject ? steps[0].id : null;

  return (
    <div className='space-y-8'>
      {/* Заголовок проекта */}
      {isFundraisingProject && fundraisingStepId ? (
        <FundraisingProjectHeader 
          project={project} 
          steps={steps}
          fundraisingStepId={fundraisingStepId}
        />
      ) : (
        <TrancheProjectHeader project={project} steps={steps} />
      )}

      {/* Дорожная карта участника */}
      <Card className='shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-background via-background to-primary/5'>
        <CardHeader className='border-b border-border bg-gradient-to-r from-primary/10 to-accent/10 pb-4'>
          <div className='flex items-center gap-3'>
            <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg'>
              <Map className='w-6 h-6 text-primary-foreground' />
            </div>
            <div>
              <CardTitle className='text-2xl font-bold text-foreground'>
                Дорожная карта проекта
              </CardTitle>
              <p className='text-sm text-muted-foreground mt-1'>
                Отслеживайте прогресс выполнения этапов
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className='p-6'>
          <ParticipantRoadmap projectId={project.id} />
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * Заголовок для долевого проекта (FUNDRAISING) со статистикой долей
 */
const FundraisingProjectHeader: FC<{
  project: ProjectViewResponse;
  steps: ProjectStepResponse[];
  fundraisingStepId: string;
}> = ({ project, steps, fundraisingStepId }) => {
  // Получаем статистику долей
  const statisticsQuery = useWrappedRTKQuery(
    useGetInvestmentShareStatisticsQuery(fundraisingStepId)
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Card className='shadow-2xl border-2 border-primary bg-gradient-to-br from-primary/5 via-background to-accent/5'>
      <CardHeader className='pb-6'>
        {/* Информация о проекте */}
        <div className='space-y-4 mb-6'>
          <div>
            <div className='flex items-center gap-2 mb-2'>
              <Building2 className='h-6 w-6 text-primary' />
              <Badge className='bg-primary text-primary-foreground shadow-md'>
                Долевой проект
              </Badge>
            </div>
            <h1 className='text-3xl font-bold text-foreground break-words'>
              {project.title}
            </h1>
          </div>

          {project.description && (
            <p className='text-muted-foreground leading-relaxed'>
              {project.description}
            </p>
          )}

          <div className='flex flex-wrap items-center gap-4 text-sm'>
            <div className='flex items-center gap-2'>
              <Users className='h-4 w-4 text-muted-foreground' />
              <span className='text-muted-foreground'>Этапов:</span>
              <span className='font-medium text-foreground'>{steps.length}</span>
            </div>
          </div>
        </div>

        {/* Инвестиционные характеристики и статистика долей */}
        <div className='flex flex-col lg:flex-row items-start gap-6'>
          {/* Инвестиционные характеристики слева */}
          {project.investmentCharacteristics && (
            <div className='flex-1 min-w-0 space-y-4'>
              {/* Общая сумма инвестиций */}
              <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary'>
                <CardContent className='p-6'>
                  <div className='space-y-2'>
                    <p className='text-sm text-muted-foreground'>Общая сумма инвестиций</p>
                    <div className='font-semibold text-2xl text-foreground'>
                      {formatCurrency(project.investmentCharacteristics.totalPrice || 0)}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Доходность */}
              {project.investmentCharacteristics.annualProfit && (
                <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-accent'>
                  <CardContent className='p-6'>
                    <div className='space-y-2'>
                      <div className='flex items-center gap-2'>
                        <Percent className='h-4 w-4 text-accent' />
                        <p className='text-sm text-muted-foreground'>Доходность</p>
                      </div>
                      <div className='font-semibold text-2xl text-foreground'>
                        {project.investmentCharacteristics.annualProfit}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Срок инвестиций */}
              {project.investmentCharacteristics.investmentPeriod && (
                <Card className='shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-l-muted'>
                  <CardContent className='p-6'>
                    <div className='space-y-2'>
                      <div className='flex items-center gap-2'>
                        <Calendar className='h-4 w-4 text-muted-foreground' />
                        <p className='text-sm text-muted-foreground'>Срок инвестиций</p>
                      </div>
                      <div className='font-semibold text-2xl text-foreground'>
                        {project.investmentCharacteristics.investmentPeriod}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Статистика долей справа */}
          <QueryHandler {...statisticsQuery}>
            {statistics => (
              <SharesStatisticsChart 
                reserved={statistics.reservedInvestmentSharesAmount}
                purchased={statistics.purchaseInvestmentSharesAmount}
                totalInvestment={project.investmentCharacteristics?.totalPrice || 0}
              />
            )}
          </QueryHandler>
        </div>
      </CardHeader>
    </Card>
  );
};

/**
 * Заголовок для траншевого проекта (без статистики долей)
 */
const TrancheProjectHeader: FC<{
  project: ProjectViewResponse;
  steps: ProjectStepResponse[];
}> = ({ project, steps }) => {
  return (
    <Card className='shadow-2xl border-2 border-primary bg-gradient-to-br from-primary/5 via-background to-accent/5'>
      <CardHeader className='pb-6'>
        <div className='space-y-4'>
          <div>
            <div className='flex items-center gap-2 mb-2'>
              <Building2 className='h-6 w-6 text-primary' />
              <Badge className='bg-accent text-accent-foreground shadow-md'>
                Траншевый проект
              </Badge>
            </div>
            <h1 className='text-3xl font-bold text-foreground break-words'>
              {project.title}
            </h1>
          </div>

          {project.description && (
            <p className='text-muted-foreground leading-relaxed'>
              {project.description}
            </p>
          )}

          <div className='flex flex-wrap items-center gap-4 text-sm'>
            <div className='flex items-center gap-2'>
              <Users className='h-4 w-4 text-muted-foreground' />
              <span className='text-muted-foreground'>Этапов:</span>
              <span className='font-medium text-foreground'>{steps.length}</span>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};

/**
 * Круговая диаграмма статистики долей
 */
const SharesStatisticsChart: FC<{
  reserved: number;
  purchased: number;
  totalInvestment: number;
}> = ({ reserved, purchased, totalInvestment }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const available = totalInvestment - reserved - purchased;

  const chartData = useMemo(() => {
    const data = [];
    
    if (purchased > 0) {
      data.push({
        name: 'Оформлено',
        value: purchased,
        fill: 'var(--chart-1)'
      });
    }
    
    if (reserved > 0) {
      data.push({
        name: 'Зарезервировано',
        value: reserved,
        fill: 'var(--chart-3)'
      });
    }
    
    if (available > 0) {
      data.push({
        name: 'Доступно',
        value: available,
        fill: 'var(--chart-5)'
      });
    }
    
    return data;
  }, [purchased, reserved, available]);

  const chartConfig = {
    value: {
      label: 'Сумма',
    },
    purchased: {
      label: 'Оформлено',
      color: 'var(--chart-1)',
    },
    reserved: {
      label: 'Зарезервировано',
      color: 'var(--chart-3)',
    },
    available: {
      label: 'Доступно',
      color: 'var(--chart-5)',
    },
  } satisfies ChartConfig;

  const totalSold = purchased + reserved;
  const percentageSold = totalInvestment > 0 ? Math.round((totalSold / totalInvestment) * 100) : 0;

  return (
    <Card className='w-full lg:w-[420px] shadow-xl border-2 border-primary/20 flex-shrink-0'>
      <CardHeader className='pb-3'>
        <div className='flex items-center gap-2'>
          <TrendingUp className='h-5 w-5 text-primary' />
          <CardTitle className='text-lg font-bold text-foreground'>
            Статистика продаж долей
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        {/* Диаграмма */}
        <ChartContainer
          config={chartConfig}
          className='mx-auto aspect-square max-h-[200px]'>
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent 
                hideLabel 
                formatter={(value) => formatCurrency(Number(value))}
              />}
            />
            <Pie
              data={chartData}
              dataKey='value'
              nameKey='name'
              innerRadius={60}
              strokeWidth={2}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor='middle'
                        dominantBaseline='middle'>
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className='fill-foreground text-2xl font-bold'>
                          {percentageSold}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          className='fill-muted-foreground text-xs'>
                          продано
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Легенда */}
        <div className='space-y-2'>
          {purchased > 0 && (
            <div className='flex items-center justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 rounded-full bg-chart-1' />
                <span className='text-muted-foreground'>Оформлено</span>
              </div>
              <span className='font-semibold text-foreground'>{formatCurrency(purchased)}</span>
            </div>
          )}
          
          {reserved > 0 && (
            <div className='flex items-center justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 rounded-full bg-chart-3' />
                <span className='text-muted-foreground'>Зарезервировано</span>
              </div>
              <span className='font-semibold text-foreground'>{formatCurrency(reserved)}</span>
            </div>
          )}
          
          {available > 0 && (
            <div className='flex items-center justify-between text-sm'>
              <div className='flex items-center gap-2'>
                <div className='w-3 h-3 rounded-full bg-chart-5' />
                <span className='text-muted-foreground'>Доступно</span>
              </div>
              <span className='font-semibold text-foreground'>{formatCurrency(available)}</span>
            </div>
          )}
        </div>

        {/* Итого */}
        <div className='pt-3 border-t border-border'>
          <div className='flex items-center justify-between'>
            <span className='text-sm font-medium text-muted-foreground'>Общая сумма:</span>
            <span className='text-lg font-bold text-foreground'>{formatCurrency(totalInvestment)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminProjectView;
