import { Card, CardContent } from '@/components/ui/card';
import React, { FC } from 'react';
import { useFindProjectByIdQuery } from '@/clients/projects/root/projectApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { ArrowRight, ChevronUp } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useChainedQuery, useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { useNavigate } from 'react-router-dom';
import { routesPath } from '@/routes';
import { ProjectPreview } from '@/clients/projects/root/dto/response/ProjectPreview';
import { ProjectInvestmentCharacteristicsResponse } from '@/clients/projects/investment/characteristic/dto/response/ProjectInvestmentCharacteristicsResponse';
import { useGetInvestmentCharacteristicsQuery } from '@/clients/projects/investment/characteristic/projectInvestmentCharacteristicsApi';

export const ParentProject: FC<{ projectId: string }> = ({ projectId }) => {
  const parentProjectQuery = useWrappedRTKQuery(useFindProjectByIdQuery(projectId)).flatMap(
    it => it.parentProject
  );

  const parentInvestSpecsQuery = useChainedQuery(
    parentProjectQuery.flatMap(it => it!.id),
    it => useGetInvestmentCharacteristicsQuery(it)
  );

  const finalQuery = parentProjectQuery.combineOptional(parentInvestSpecsQuery);

  return (
    <QueryHandler {...finalQuery} emptyDataComponent={<div />}>
      {([project, investSpecs]) => (
        <ParentProjectContent parentProject={project!} investmentCharacteristics={investSpecs} />
      )}
    </QueryHandler>
  );
};

const ParentProjectContent: FC<{
  parentProject: ProjectPreview;
  investmentCharacteristics: ProjectInvestmentCharacteristicsResponse | null;
}> = ({ parentProject, investmentCharacteristics }) => {
  const navigate = useNavigate();

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Card className='relative overflow-hidden border-0 shadow-lg cursor-pointer hover:shadow-xl transition-all duration-500 group h-24'>
      {/* Фоновое изображение */}
      <div className='absolute inset-0'>
        {/* Градиентные оверлеи */}
        <div className='absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-background/80' />
        <div className='absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10' />
        {/* Оверлей при наведении */}
        <div className='absolute inset-0 bg-background/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
      </div>

      <CardContent
        onClick={() => navigate(routesPath.projectsItem.replace(':projectId', parentProject.id))}
        className='relative p-6 h-full'>
        {/* Базовый контент (скрывается при наведении) */}
        <div className='absolute inset-6 flex items-center justify-between opacity-100 group-hover:opacity-0 transition-all duration-300'>
          <div className='flex items-center gap-4 min-w-0 flex-1'>
            <div className='flex items-center justify-center w-12 h-12 rounded-xl bg-card/20 backdrop-blur-sm border border-border/30 shadow-lg flex-shrink-0 transition-all duration-500'>
              <ChevronUp className='h-6 w-6 text-card-foreground' />
            </div>

            <div className='min-w-0 flex-1'>
              <div className='text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1'>
                Родительский проект
              </div>
              <h3 className='text-xl font-bold text-card-foreground mb-1 truncate drop-shadow-sm'>
                {parentProject.title}
              </h3>
            </div>
          </div>

          {/* Простая стрелка в базовом состоянии */}
          <div className='flex items-center justify-center w-8 h-8 rounded-full bg-card/20 backdrop-blur-sm border border-border/30 transition-all duration-500'>
            <ArrowRight className='h-4 w-4 text-card-foreground transition-all duration-300' />
          </div>
        </div>

        {/* Детальный контент (появляется при наведении) */}
        <div className='absolute inset-6 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:delay-200 flex items-center justify-between'>
          <div className='flex items-center gap-4 min-w-0 flex-1'>
            <div className='flex items-center justify-center w-12 h-12 rounded-xl bg-primary shadow-lg flex-shrink-0'>
              <ChevronUp className='h-6 w-6 text-primary-foreground' />
            </div>

            <div className='min-w-0 flex-1'>
              <div className='text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1'>
                Родительский проект
              </div>
              <h3 className='text-xl font-bold text-foreground mb-2 truncate'>
                {parentProject.title}
              </h3>
              <p className='text-sm text-muted-foreground line-clamp-1 leading-relaxed'>
                {parentProject.shortDescription || 'Описание родительского проекта'}
              </p>
            </div>
          </div>

          {/* Инвестиционные характеристики при наведении */}
          {investmentCharacteristics && (
            <div className='flex items-center gap-6'>
              <div className='text-right hidden sm:block'>
                <div className='text-xs font-medium text-muted-foreground uppercase tracking-wider'>
                  Доходность
                </div>
                <div className='text-lg font-bold text-accent-foreground'>
                  {investmentCharacteristics.annualProfit || 'Не указана'}
                </div>
              </div>

              <Separator orientation='vertical' className='h-8 hidden lg:block' />

              <div className='text-right hidden lg:block'>
                <div className='text-xs font-medium text-muted-foreground uppercase tracking-wider'>
                  Стоимость
                </div>
                <div className='text-sm font-semibold text-foreground'>
                  {formatCurrency(investmentCharacteristics.totalPrice)}
                </div>
              </div>

              {investmentCharacteristics.investmentPeriod && (
                <>
                  <Separator orientation='vertical' className='h-8 hidden xl:block' />
                  <div className='text-right hidden xl:block'>
                    <div className='text-xs font-medium text-muted-foreground uppercase tracking-wider'>
                      Период
                    </div>
                    <div className='text-sm font-semibold text-foreground'>
                      {investmentCharacteristics.investmentPeriod}
                    </div>
                  </div>
                </>
              )}

              {/* Улучшенная стрелка при наведении */}
              <div className='flex items-center justify-center w-10 h-10 rounded-full bg-card shadow-lg ml-4 border'>
                <ArrowRight className='h-5 w-5 text-primary translate-x-0.5' />
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
