import { FC } from 'react';
import { ProjectViewPreview } from '@/clients/projects/root/dto/response/ProjectViewPreview';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { BanknoteArrowUp, Calendar, Clock, Image, TrendingUp } from 'lucide-react';
import { routesPath } from '@/routes';
import { useNavigate } from 'react-router-dom';
import { FileByIdContent } from '@/components/common/File/FileByIdContent';
import { ParticipationBadge } from '@/components/Projects2/common/ParticipationBadge';

interface ProjectCardProps {
  project: ProjectViewPreview;
}

export const ProjectCard: FC<ProjectCardProps> = ({ project }) => {
  const navigate = useNavigate();
  const formatCurrency = (amount: number): string => {
    if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}М ₽`;
    }
    if (amount >= 1000) {
      return `${(amount / 1000).toFixed(0)}К ₽`;
    }
    return `${amount.toLocaleString()} ₽`;
  };

  const calculateROI = (): number | null => {
    if (!project.investmentCharacteristics) return null;
    const { totalPrice, priceAfterSelling } = project.investmentCharacteristics;
    if (!totalPrice || !priceAfterSelling) return null;
    return ((priceAfterSelling - totalPrice) / totalPrice) * 100;
  };

  const roi = calculateROI();

  return (
    <Card
      onClick={() => navigate(routesPath.projectsItem.replace(':projectId', project.id))}
      className='group transition-all duration-300 border-0 shadow-md hover:shadow-2xl cursor-pointer overflow-hidden hover:-translate-y-1'>
      {/* Изображение с градиентным оверлеем */}
      <div className='relative h-48 overflow-hidden bg-muted rounded-lg border shadow-sm'>
        <ImageContent fileId={project.mainImageId} />
        {/* Градиентный оверлей */}
        <div className='absolute inset-0 bg-gradient-to-t from-border via-transparent to-transparent' />

        {/* Бейджи */}
        <div className='absolute top-4 right-4 flex gap-2'>
          <ParticipationBadge type={project.type} published={project.published} />
        </div>
      </div>

      <CardHeader className='pb-3'>
        <div className='space-y-2'>
          <h3 className='font-bold text-xl cursor-pointer transition-colors line-clamp-2 leading-tight group-hover:text-primary'>
            {project.title}
          </h3>
          {project.shortDescription && (
            <p className='text-sm line-clamp-3 leading-relaxed'>{project.shortDescription}</p>
          )}
        </div>
      </CardHeader>

      <CardContent className='pt-0 pb-5'>
        {project.investmentCharacteristics ? (
          <div className='space-y-4'>
            {/* Основные финансовые показатели */}
            <div className='bg-secondary rounded-xl p-4 space-y-3'>
              <div className='flex justify-between items-center'>
                <span className='text-secondary-foreground text-sm font-medium'>
                  Стоимость проекта
                </span>
                <span className='font-bold text-lg text-secondary-foreground'>
                  {formatCurrency(project.investmentCharacteristics.totalPrice)}
                </span>
              </div>

              {roi !== null && (
                <div className='flex justify-between items-center'>
                  <span className='text-secondary-foreground text-sm font-medium'>
                    Ожидаемая доходность
                  </span>
                  <span className='font-bold text-lg text-accent-foreground flex items-center gap-1'>
                    <TrendingUp size={16} />
                    {roi.toFixed(1)}%
                  </span>
                </div>
              )}

              {/*{project.investmentCharacteristics.annualProfit && (*/}
              {/*  <div className='flex justify-between items-center'>*/}
              {/*    <span className='text-secondary-foreground text-sm font-medium'>*/}
              {/*      Годовая доходность*/}
              {/*    </span>*/}
              {/*    <span className='font-semibold text-secondary-foreground'>*/}
              {/*      {project.investmentCharacteristics.annualProfit}*/}
              {/*    </span>*/}
              {/*  </div>*/}
              {/*)}*/}
            </div>

            {/* Дополнительные характеристики */}
            <div className='grid grid-flow-col gap-3 text-sm'>
              {project.investmentCharacteristics.investmentPeriod && (
                <div className='flex items-center gap-2 p-3 bg-secondary rounded-lg'>
                  <Calendar size={16} className='text-accent-foreground' />
                  <div>
                    <p className='text-accent-foreground font-medium'>Период</p>
                    <p className='text-secondary-foreground font-semibold'>
                      {project.investmentCharacteristics.investmentPeriod}
                    </p>
                  </div>
                </div>
              )}

              {project.investmentCharacteristics.priceAfterSelling && (
                <div className='flex items-center gap-2 p-3 bg-secondary rounded-lg'>
                  <BanknoteArrowUp size={16} className='text-accent-foreground' />
                  <div>
                    <p className='text-accent-foreground font-medium'>Цена продажи</p>
                    <p className='text-secondary-foreground font-semibold'>
                      {formatCurrency(project.investmentCharacteristics.priceAfterSelling)}
                    </p>
                  </div>
                </div>
              )}

              {project.investmentCharacteristics.monthlyIncome && (
                <div className='flex items-center gap-2 p-3 bg-secondary rounded-lg'>
                  <Clock size={16} className='text-accent-foreground' />
                  <div>
                    <p className='text-accent-foreground font-medium'>В месяц</p>
                    <p className='text-secondary-foreground font-semibold'>
                      {project.investmentCharacteristics.monthlyIncome}%
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className='bg-secondary rounded-xl p-4 text-center'>
            <p className='text-secondary-foreground text-sm'>
              Инвестиционные характеристики уточняются
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const ImageContent: FC<{ fileId?: string }> = ({ fileId }) => {
  if (!fileId) {
    return (
      <div className='w-full h-full flex items-center justify-center bg-gray-100 text-gray-400'>
        <Image size={48} />
      </div>
    );
  }

  return <FileByIdContent fileId={fileId} className='w-full h-full object-cover' />;
};
