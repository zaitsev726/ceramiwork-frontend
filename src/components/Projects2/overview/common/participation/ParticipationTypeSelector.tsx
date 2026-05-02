import { FC } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Building2, User } from 'lucide-react';
import { ParticipationType } from '@/clients/projects/steps';

interface ParticipationTypeSelectorProps {
  value: ParticipationType;
  onChange: (value: ParticipationType) => void;
}

/**
 * Компонент выбора типа участника (физ/юр лицо)
 */
export const ParticipationTypeSelector: FC<ParticipationTypeSelectorProps> = ({
  value,
  onChange
}) => {
  return (
    <div className='space-y-3'>
      <h3 className='text-lg font-semibold text-foreground flex items-center gap-2'>
        <User className='h-5 w-5 text-primary' />
        Тип участника
      </h3>
      <ToggleGroup
        type='single'
        value={value}
        onValueChange={val => val && onChange(val as ParticipationType)}
        className='grid grid-cols-2 gap-3'>
        <ToggleGroupItem
          value={ParticipationType.INDIVIDUAL}
          className='data-[state=on]:bg-primary data-[state=on]:text-primary-foreground
                    data-[state=on]:shadow-lg transition-all duration-300 p-4 h-auto flex-col gap-2'>
          <User className='h-5 w-5' />
          <span className='font-semibold'>Физическое лицо</span>
        </ToggleGroupItem>
        <ToggleGroupItem
          value={ParticipationType.LEGAL}
          className='data-[state=on]:bg-primary data-[state=on]:text-primary-foreground
                    data-[state=on]:shadow-lg transition-all duration-300 p-4 h-auto flex-col gap-2'>
          <Building2 className='h-5 w-5' />
          <span className='font-semibold'>Юридическое лицо</span>
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
};
