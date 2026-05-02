import { FC } from 'react';
import { useFindProjectByIdQuery } from '@/clients/projects/root/projectApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { BackButton } from '@/components/common/BackButton';
import { useAppSelector } from '@/store';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { routesPath } from '@/routes';
import { ParticipationBadge } from '@/components/Projects2/common/ParticipationBadge';

export const ProjectHeading: FC<{ projectId: string }> = ({ projectId }) => {
  const projectQuery = useFindProjectByIdQuery(projectId);

  const { authUserPreview } = useAppSelector(state => state.auth);
  const isAdmin = authUserPreview.roles === 'ADMIN';

  return (
    <QueryHandler {...projectQuery}>
      {project => <ProjectHeadingContent project={project} isAdmin={isAdmin} />}
    </QueryHandler>
  );
};

const ProjectHeadingContent: FC<{
  project: ProjectViewResponse;
  isAdmin: boolean;
}> = ({ project, isAdmin }) => {
  const navigate = useNavigate();

  return (
    <Card>
      <div className='flex items-start justify-between gap-6'>
        <BackButton />
        <CardContent>
          <h1 className='text-4xl font-bold text-foreground mb-2'>{project.title}</h1>
          <p className='text-lg text-muted-foreground max-w-2xl'>{project.shortDescription}</p>
        </CardContent>

        <div className='grid grid-flow-row gap-6'>
          <CardFooter className='flex items-center gap-6'>
            <div className='text-right'>
              <div className='text-sm text-muted-foreground mb-1'>Тип проекта</div>
              <ParticipationBadge type={project.type} published={project.published} />
            </div>
          </CardFooter>
          {isAdmin && (
            <Button
              variant='outline'
              className='m-2'
              onClick={() => navigate(routesPath.projectEdit.replace(':projectId', project.id))}>
              Редактировать проект
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};
