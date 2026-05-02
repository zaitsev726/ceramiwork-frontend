import { FC } from 'react';
import { Building2, User } from 'lucide-react';
import { ParticipationType } from '@/clients/projects/steps';

interface ParticipationTypeDisplayProps {
  participationType: ParticipationType;
}

/**
 * Компонент отображения выбранного типа участника
 */
export const ParticipationTypeDisplay: FC<ParticipationTypeDisplayProps> = ({
  participationType
}) => {
  return (
    <div className='p-4 bg-muted/50 rounded-lg border border-border'>
      <p className='text-xs text-muted-foreground mb-2'>Тип участия</p>
      <div className='flex items-center gap-2'>
        {participationType === ParticipationType.INDIVIDUAL ? (
          <>
            <User className='h-4 w-4 text-primary' />
            <span className='font-medium text-foreground'>Физическое лицо</span>
          </>
        ) : (
          <>
            <Building2 className='h-4 w-4 text-primary' />
            <span className='font-medium text-foreground'>Юридическое лицо</span>
          </>
        )}
      </div>
    </div>
  );
};
