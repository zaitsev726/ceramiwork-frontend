import { FC } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { useFindAllProjectsQuery } from '@/clients/projects';
import type { ProjectViewPreview } from '@/clients/projects/root/dto/response/ProjectViewPreview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertCircle, ArrowRight, Building2, Calendar, TrendingUp, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FileByIdContent } from '../common/File';
import { routesPath } from '@/routes';
import { useAppSelector } from '@/store';
import { Roles } from '@/store/auth/types';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

/**
 * Панель инвестора - главная страница с инвестициями
 * Container: получает проекты пользователя и доли
 */
export const InvestorDashboard: FC = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  // Получаем проекты:
  // - Для администратора: все проекты
  // - Для инвестора: только проекты с участием пользователя (authUserId)
  const projectsQuery = useWrappedRTKQuery(
    useFindAllProjectsQuery({
      pageNum: 0,
      pageSize: 100,
      published: true,
      ...(isAdmin ? {} : { authUserId: authUserPreview?.id })
    })
  )
    .flatMap(it => it.data)
    .filter(it => it.type != ProjectType.GROUP);

  return (
    <div className='container mx-auto p-6 space-y-8 max-w-7xl'>
      <QueryHandler {...projectsQuery}>
        {projects => <InvestorDashboardContent allProjects={projects} />}
      </QueryHandler>
    </div>
  );
};

interface InvestorDashboardContentProps {
  allProjects: ProjectViewPreview[];
}

/**
 * Presentation: отображение списка инвестиций
 */
const InvestorDashboardContent: FC<InvestorDashboardContentProps> = ({ allProjects }) => {
  const navigate = useNavigate();

  // Проекты уже отфильтрованы на уровне API запроса
  const investorProjects = allProjects;

  return (
    <>
      {/* Заголовок страницы */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-foreground flex items-center gap-3'>
            <Wallet className='h-8 w-8 text-primary' />
            Мои инвестиции
          </h1>
          <p className='text-muted-foreground mt-2'>Управление инвестиционным портфелем</p>
        </div>
      </div>

      {/* Список проектов */}
      <Card className='shadow-lg'>
        <CardHeader className='border-b border-border'>
          <CardTitle className='text-xl font-bold text-foreground flex items-center gap-3'>
            <TrendingUp className='h-6 w-6 text-primary' />
            Проекты с участием
          </CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          {investorProjects.length === 0 ? (
            <div className='py-16 text-center px-6'>
              <AlertCircle className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
              <p className='text-lg font-semibold text-foreground mb-2'>
                У вас пока нет активных инвестиций
              </p>
              <p className='text-muted-foreground mb-6'>
                Начните инвестировать в проекты недвижимости
              </p>
              <Button
                size='lg'
                className='shadow-lg hover:shadow-xl transition-all duration-300'
                onClick={() => navigate('/projects')}>
                <TrendingUp className='h-5 w-5 mr-2' />
                Обзор проектов
              </Button>
            </div>
          ) : (
            <ScrollArea className='h-[600px]'>
              <div className='divide-y divide-border'>
                {investorProjects.map(project => (
                  <InvestmentProjectCard
                    key={project.id}
                    project={project}
                    onNavigate={() =>
                      navigate(routesPath.portfolioProject.replace(':projectId', project.id))
                    }
                  />
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </>
  );
};

interface InvestmentProjectCardProps {
  project: ProjectViewPreview;
  onNavigate: () => void;
}

/**
 * Карточка проекта в списке инвестиций
 */
const InvestmentProjectCard: FC<InvestmentProjectCardProps> = ({ project, onNavigate }) => {
  // const totalInvested = useMemo(() => {
  //   return shares.reduce((sum, share) => sum + share.amount, 0);
  // }, [shares]);

  // const formatCurrency = (amount: number) => {
  //   return new Intl.NumberFormat('ru-RU', {
  //     style: 'currency',
  //     currency: 'RUB',
  //     minimumFractionDigits: 0
  //   }).format(amount);
  // };

  // const getStatusBadge = (status: string) => {
  //   const statusMap: Record<
  //     string,
  //     { label: string; variant: 'default' | 'secondary' | 'outline' }
  //   > = {
  //     NEW: { label: 'Новый', variant: 'secondary' },
  //     IN_PROGRESS: { label: 'В процессе', variant: 'default' },
  //     COMPLETED: { label: 'Завершен', variant: 'outline' },
  //     RESERVED: { label: 'Зарезервировано', variant: 'secondary' },
  //     PURCHASED: { label: 'Куплено', variant: 'default' }
  //   };

  //   const config = statusMap[status] || { label: status, variant: 'outline' as const };
  //   return <Badge variant={config.variant}>{config.label}</Badge>;
  // };

  return (
    <div className='p-6 hover:bg-accent/5 transition-colors duration-300'>
      <div className='grid lg:grid-cols-[200px_1fr_auto] gap-6 items-center'>
        {/* Изображение проекта */}
        <div className='relative h-32 w-full rounded-lg overflow-hidden shadow-md'>
          {project.mainImageId ? (
            <FileByIdContent fileId={project.mainImageId} className='w-full h-full object-cover' />
          ) : (
            <div className='w-full h-full bg-gradient-to-br from-muted to-accent/20 flex items-center justify-center'>
              <Building2 className='h-12 w-12 text-muted-foreground' />
            </div>
          )}
        </div>

        {/* Информация о проекте */}
        <div className='space-y-3'>
          <h3 className='text-lg font-bold text-foreground hover:text-primary transition-colors cursor-pointer'>
            {project.title}
          </h3>

          {/* <div className='flex flex-wrap gap-2 items-center text-sm text-muted-foreground'>
            <div className='flex items-center gap-1'>
              <RussianRuble className='h-4 w-4' />
              <span>
                Инвестировано:{' '}
                <strong className='text-foreground'>{formatCurrency(totalInvested)}</strong>
              </span>
            </div>
            {shares.length > 1 && (
              <div className='flex items-center gap-1'>
                <Wallet className='h-4 w-4' />
                <span>
                  {shares.length}{' '}
                  {shares.length === 1 ? 'доля' : shares.length < 5 ? 'доли' : 'долей'}
                </span>
              </div>
            )}
          </div> */}

          <div className='flex flex-wrap gap-2'>
            {/* {shares.map(share => getStatusBadge(share.status))} */}
            {project.investmentCharacteristics?.investmentPeriod && (
              <Badge variant='outline' className='flex items-center gap-1'>
                <Calendar className='h-3 w-3' />
                {project.investmentCharacteristics.investmentPeriod} мес
              </Badge>
            )}
            {project.investmentCharacteristics?.annualProfit && (
              <Badge variant='outline' className='flex items-center gap-1'>
                <TrendingUp className='h-3 w-3' />
                {project.investmentCharacteristics.annualProfit}% годовых
              </Badge>
            )}
          </div>
        </div>

        {/* Действия */}
        <div className='flex flex-col items-end gap-3'>
          <Button
            variant='outline'
            size='lg'
            onClick={onNavigate}
            className='shadow-md hover:shadow-lg transition-all duration-300 min-w-[160px]'>
            Подробнее
            <ArrowRight className='h-4 w-4 ml-2' />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InvestorDashboard;
