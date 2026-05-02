import { FC } from 'react';
import { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import { useFindProjectByIdQuery } from '@/clients/projects/root/projectApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { isChild } from '@/components/Projects2/utils/projectUtils';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';
import { BuyLoanAgreementProject } from '@/components/Projects2/overview/child/loan/buymodal';
import {
  BuyPurchaseAgreementProjectModal
} from '@/components/Projects2/overview/child/purchase/BuyPurchaseAgreementProjectModal';
import { Card, CardContent } from '@/components/ui/card';
import { BuyLoanProjectModal } from './child/loan/BuyLoanProjectModal';

export const ParticipationBlock: FC<{projectId: string}> = ({ projectId }) => {
  const projectQuery = useFindProjectByIdQuery(projectId);

  return (
    <QueryHandler {...projectQuery}>
      {project => <ParticipationBlockContent project={project} />}
    </QueryHandler>
  );
}

const ParticipationBlockContent: FC<{ project: ProjectViewResponse }> = ({ project }) => {
  if (!project.published || !isChild(project.type)) {
    return <div/>;
  }

  return (
    <Card>
      <CardContent>
        {project.type === ProjectType.LOAN_AGREEMENT && (
          <BuyLoanProjectModal projectId={project.id} />
        )}
        {project.type === ProjectType.PURCHASE_AGREEMENT && (
          <BuyPurchaseAgreementProjectModal projectId={project.id} />
        )}
      </CardContent>
    </Card>
  )
}