import { FC, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Calendar, FileCheck, Percent, RussianRuble, TrendingUp } from 'lucide-react';
import type { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import type { InvestmentShareViewPreview } from '@/clients/projects/shares/dto/response/InvestmentShareViewPreview';
import type { ProjectStepResponse } from '@/clients/projects/steps/dto/response/ProjectStepResponse';
import { ProjectStepType } from '@/clients/projects/steps/dto/data/ProjectStepType';

interface ProjectHeaderCardProps {
  project: ProjectViewResponse;
  shares: InvestmentShareViewPreview[];
  steps: ProjectStepResponse[];
}

/**
 * Карточка заголовка проекта с характеристиками и статистикой инвестора
 * Поддерживает два типа проектов:
 * - FUNDRAISING: проекты с инвестиционными долями (пользователь владеет частью)
 * - TRANCHE_GROUP: проекты по договору купли-продажи (пользователь владеет всем проектом)
 */
export const ProjectHeaderCard: FC<ProjectHeaderCardProps> = ({ project, shares, steps }) => {
  // Определяем тип проекта по первому этапу
  const projectType = useMemo(() => {
    return steps[0]?.type || ProjectStepType.FUNDRAISING;
  }, [steps]);

  const isFundraisingProject = projectType === ProjectStepType.FUNDRAISING;
  const isTrancheProject = projectType === ProjectStepType.TRANCHE_GROUP;

  // Расчет статистики инвестора для FUNDRAISING проектов
  const totalInvested = useMemo(() => {
    if (!isFundraisingProject) return 0;
    return shares.reduce((sum, share) => sum + share.amount, 0);
  }, [shares, isFundraisingProject]);

  const investorSharePercentage = useMemo(() => {
    if (
      !isFundraisingProject ||
      !project.investmentCharacteristics?.totalPrice ||
      totalInvested === 0
    ) {
      return 0;
    }
    return (totalInvested / project.investmentCharacteristics.totalPrice) * 100;
  }, [totalInvested, project.investmentCharacteristics?.totalPrice, isFundraisingProject]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getSharesLabel = (count: number) => {
    if (count === 1) return 'доля';
    if (count >= 2 && count <= 4) return 'доли';
    return 'долей';
  };

  return (
    <Card className='shadow-xl bg-gradient-to-r from-primary/5 to-accent/5 border-l-4 border-l-primary hover:shadow-2xl transition-all duration-300'>
      <CardContent className='p-8'>
        <div className='flex flex-col lg:flex-row items-start gap-6'>
          {/* Основная информация о проекте */}
          <div className='flex-1 space-y-6 min-w-0'>
            {/* Заголовок с иконкой */}
            <div className='flex items-start gap-4'>
              <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg flex-shrink-0'>
                <Building2 className='w-6 h-6 text-primary-foreground' />
              </div>
              <div className='flex-1 min-w-0'>
                <h1 className='text-3xl font-bold text-foreground mb-2 break-words'>
                  {project.title}
                </h1>
                <p className='text-muted-foreground text-sm'>Инвестиционный проект</p>
              </div>
            </div>

            {/* Описание */}
            {project.shortDescription && (
              <p className='text-foreground leading-relaxed text-base break-words'>
                {project.shortDescription}
              </p>
            )}

            {/* Характеристики проекта */}
            {project.investmentCharacteristics && (
              <div className='grid md:grid-cols-3 gap-4'>
                {project.investmentCharacteristics.investmentPeriod && (
                  <div className='flex items-center gap-3 p-4 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-border'>
                    <div className='w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0'>
                      <Calendar className='h-5 w-5 text-primary' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <div className='text-xs text-muted-foreground mb-1'>Срок инвестиций</div>
                      <div className='font-semibold text-foreground text-lg truncate'>
                        {project.investmentCharacteristics.investmentPeriod}
                      </div>
                    </div>
                  </div>
                )}

                {project.investmentCharacteristics.annualProfit && (
                  <div className='flex items-center gap-3 p-4 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-border'>
                    <div className='w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0'>
                      <Percent className='h-5 w-5 text-accent' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <div className='text-xs text-muted-foreground mb-1'>Годовая доходность</div>
                      <div className='font-semibold text-foreground text-lg truncate'>
                        {project.investmentCharacteristics.annualProfit}
                      </div>
                    </div>
                  </div>
                )}

                {project.investmentCharacteristics.totalPrice && (
                  <div className='flex items-center gap-3 p-4 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-border'>
                    <div className='w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0'>
                      <RussianRuble className='h-5 w-5 text-primary' />
                    </div>
                    <div className='min-w-0 flex-1'>
                      <div className='text-xs text-muted-foreground mb-1'>Стоимость проекта</div>
                      <div
                        className='font-semibold text-foreground text-lg truncate'
                        title={formatCurrency(project.investmentCharacteristics.totalPrice)}>
                        {formatCurrency(project.investmentCharacteristics.totalPrice)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Статистика инвестора */}
          {isFundraisingProject ? (
            // Карточка для FUNDRAISING проекта (долевое участие)
            <Card className='shadow-lg border-l-4 border-l-accent w-full lg:w-auto lg:min-w-[280px] lg:max-w-[320px] hover:shadow-xl transition-all duration-300'>
              <CardContent className='p-6 space-y-6'>
                {/* Заголовок */}
                <div className='flex items-center gap-2 pb-3 border-b border-border'>
                  <div className='w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0'>
                    <TrendingUp className='h-4 w-4 text-accent' />
                  </div>
                  <h3 className='text-sm font-semibold text-muted-foreground uppercase tracking-wide'>
                    Ваша инвестиция
                  </h3>
                </div>

                {/* Сумма инвестиций */}
                <div className='space-y-2'>
                  <div
                    className='text-3xl font-bold text-foreground break-words'
                    title={formatCurrency(totalInvested)}>
                    {formatCurrency(totalInvested)}
                  </div>
                  <div className='text-xs text-muted-foreground'>
                    {shares.length} {getSharesLabel(shares.length)}
                  </div>
                  <div className='h-1 w-24 bg-gradient-to-r from-accent to-primary rounded-full' />
                </div>

                {/* Процент от проекта */}
                {project.investmentCharacteristics?.totalPrice && totalInvested > 0 && (
                  <div className='pt-4 border-t border-border space-y-2'>
                    <div className='text-xs text-muted-foreground font-medium'>
                      Ваша доля в проекте
                    </div>
                    <div className='flex items-baseline gap-2 flex-wrap'>
                      <span className='text-2xl font-bold text-primary'>
                        {investorSharePercentage.toFixed(2)}%
                      </span>
                      <span className='text-xs text-muted-foreground'>от общей стоимости</span>
                    </div>
                  </div>
                )}

                {/* Если нет инвестиций */}
                {totalInvested === 0 && (
                  <div className='pt-4 border-t border-border'>
                    <p className='text-sm text-muted-foreground text-center'>
                      У вас пока нет долей в этом проекте
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            // Карточка для TRANCHE_GROUP проекта (владение всем проектом)
            <Card className='shadow-lg border-l-4 border-l-primary w-full lg:w-auto lg:min-w-[280px] lg:max-w-[320px] hover:shadow-xl transition-all duration-300'>
              <CardContent className='p-6 space-y-4'>
                {/* Заголовок */}
                <div className='flex items-center gap-2 pb-3 border-b border-border'>
                  <div className='w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0'>
                    <FileCheck className='h-4 w-4 text-primary' />
                  </div>
                  <h3 className='text-sm font-semibold text-muted-foreground uppercase tracking-wide'>
                    Ваш проект
                  </h3>
                </div>

                {/* Статус владения */}
                <div className='bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-5 border border-primary/20'>
                  <div className='flex items-center justify-between mb-3'>
                    <Badge variant='default' className='bg-primary text-primary-foreground'>
                      Договор купли-продажи
                    </Badge>
                  </div>
                  <p className='text-sm text-muted-foreground leading-relaxed break-words'>
                    Вы являетесь владельцем этого проекта по договору купли-продажи
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
