import { FC } from 'react';
import { ProjectInvestmentCharacteristicsResponse } from '@/clients/projects/investment/characteristic/dto/response/ProjectInvestmentCharacteristicsResponse';
import { useGetInvestmentCharacteristicsQuery } from '@/clients/projects/investment/characteristic/projectInvestmentCharacteristicsApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export const ProjectInvestmentCharacteristics: FC<{ projectId: string }> = ({ projectId }) => {
  const query = useGetInvestmentCharacteristicsQuery(projectId);

  return (
    <QueryHandler {...query}>
      {data => <ProjectInvestmentCharacteristicsContent {...data} />}
    </QueryHandler>
  );
};

const ProjectInvestmentCharacteristicsContent: FC<ProjectInvestmentCharacteristicsResponse> = ({
  totalPrice,
  priceAfterSelling,
  investmentPeriod,
  annualProfit
}) => {
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader hidden={true} className='text-xl font-semibold'>
        Инвестиционные показатели
      </CardHeader>
      <CardContent className='grid grid-cols-2 gap-4'>
        <Card>
          <CardContent className='p-4'>
            <div className='text-sm text-muted-foreground mb-1'>Общая стоимость</div>
            <div className='text-xl font-bold'>{formatCurrency(totalPrice)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className='p-4'>
            <div className='text-sm text-muted-foreground mb-1'>Ожидаемая цена после продажи</div>
            <div className='text-xl font-bold'>{formatCurrency(priceAfterSelling)}</div>
          </CardContent>
        </Card>
        {annualProfit && (
          <Card>
            <CardContent className='p-4'>
              <div className='text-sm text-muted-foreground mb-1'>Ожидаемая годовая доходность</div>
              <div className='text-xl font-bold text-accent-foreground'>{annualProfit} годовых</div>
            </CardContent>
          </Card>
        )}
        {investmentPeriod && (
          <Card>
            <CardContent className='p-4'>
              <div className='text-sm text-muted-foreground mb-1'>
                Ожидаемый период инвестирования
              </div>
              <div className='text-xl font-bold'>{investmentPeriod}</div>
            </CardContent>
          </Card>
        )}
        <Card className='col-span-2'>
          <CardContent className='p-4'>
            <div className='text-sm text-muted-foreground mb-1'>Ожидаемая прибыль</div>
            <div className='text-3xl font-bold'>
              {formatCurrency(priceAfterSelling - totalPrice)}
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};
