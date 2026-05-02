import React, { FC } from 'react';
import { Badge } from '@/components/ui/badge';
import { User, Users } from 'lucide-react';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

type BadgeType = 'LOAN_AGREEMENT' | 'PURCHASE_AGREEMENT' | 'GROUP' | 'DRAFT';

export const ParticipationBadge: FC<{ type: ProjectType, published: boolean }> = ({ type, published }) => {
  const getBadgeType = () => {
    if (!published) return 'DRAFT';
    switch (type) {
      case ProjectType.GROUP:
        return 'GROUP';
      case ProjectType.LOAN_AGREEMENT:
        return 'LOAN_AGREEMENT';
      case ProjectType.PURCHASE_AGREEMENT:
        return 'PURCHASE_AGREEMENT';
    }
  };

  return <ParticipationBadgeContent type={getBadgeType()} />
}

const ParticipationBadgeContent: FC<{ type: BadgeType }> = ({ type }) => {

  const getParticipationTypeLabel = (type: BadgeType): string => {
    return type === 'LOAN_AGREEMENT' ? 'Долевое' : 'Целиком';
  };

  const getParticipationTypeIcon = (type: BadgeType) => {
    return type === 'LOAN_AGREEMENT' ? Users : User;
  };

  const ParticipationIcon = getParticipationTypeIcon(type);

  switch (type) {
      case 'LOAN_AGREEMENT':
        return (
          <Badge className='bg-primary text-primary-foreground hover:bg-primary/90'>
                <ParticipationIcon size={12} className='mr-1' />
                {getParticipationTypeLabel(type)}
          </Badge>
        );
      case 'PURCHASE_AGREEMENT':
        return (
          <Badge variant='outline' className='border-primary/20 text-primary bg-white'>
            <ParticipationIcon size={12} className='mr-1' />
            {getParticipationTypeLabel(type)}
          </Badge>
        );
      case 'DRAFT':
        return (
          <Badge variant='outline' className='border-muted text-muted-foreground bg-background'>
            Черновик
          </Badge>
        );
      case 'GROUP':
        return (
          <Badge className='bg-secondary text-secondary-foreground hover:bg-secondary/80'>
            Группа
          </Badge>
        );
    }
}