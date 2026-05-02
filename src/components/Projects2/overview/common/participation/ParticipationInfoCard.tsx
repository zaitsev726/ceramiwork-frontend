import { FC, ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { ParticipationType } from '@/clients/projects/steps';
import { ParticipationTypeDisplay } from './ParticipationTypeDisplay';

interface ParticipationInfoCardProps {
  projectName: string;
  participationType: ParticipationType;
  infoItems: ReactNode;
  nextSteps?: ReactNode;
}

/**
 * Информационная карточка об участии в проекте
 */
export const ParticipationInfoCard: FC<ParticipationInfoCardProps> = ({
  projectName,
  participationType,
  infoItems,
  nextSteps
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Card className='shadow-lg border-l-4 border-l-primary bg-gradient-to-r from-card to-muted/30'>
      <CardContent className='p-6 space-y-6'>
        <div>
          <h3 className='text-lg font-semibold text-foreground mb-4 flex items-center gap-2'>
            <CheckCircle2 className='h-5 w-5 text-primary' />
            Информация об участии
          </h3>

          <div className='space-y-4'>
            <div className='flex justify-between items-center p-4 bg-accent/10 rounded-lg border border-accent/20'>
              <span className='text-sm text-muted-foreground'>Проект</span>
              <span className='font-semibold text-foreground'>{projectName}</span>
            </div>

            {infoItems}

            <ParticipationTypeDisplay participationType={participationType} />
          </div>
        </div>

        {nextSteps && (
          <div className='pt-4 border-t border-border'>
            <h4 className='font-semibold text-foreground mb-3'>Следующие шаги:</h4>
            {nextSteps}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// Вспомогательные компоненты для элементов информации
export const InfoItem: FC<{ label: string; value: ReactNode; highlight?: boolean }> = ({
  label,
  value,
  highlight = false
}) => (
  <div className='flex justify-between items-center p-4 bg-accent/10 rounded-lg border border-accent/20'>
    <span className='text-sm text-muted-foreground'>{label}</span>
    <span className={highlight ? 'text-2xl font-bold text-foreground' : 'font-semibold text-foreground'}>
      {value}
    </span>
  </div>
);

export const NextStepsList: FC<{ steps: string[] }> = ({ steps }) => (
  <ul className='space-y-2 text-sm text-muted-foreground'>
    {steps.map((step, index) => (
      <li key={index} className='flex items-start gap-2'>
        <CheckCircle2 className='h-4 w-4 text-primary mt-0.5 shrink-0' />
        <span>{step}</span>
      </li>
    ))}
  </ul>
);
