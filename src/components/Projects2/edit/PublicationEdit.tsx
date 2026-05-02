import { FC } from 'react';
import {
  useFindProjectByIdQuery,
  usePatchProjectMutation
} from '@/clients/projects/root/projectApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import { Switch } from '@/components/ui/switch';
import { Card } from '@/components/ui/card';

export const PublicationEdit: FC<{ projectId: string }> = ({ projectId }) => {
  const projectQuery = useFindProjectByIdQuery(projectId);

  return (
    <QueryHandler {...projectQuery}>
      {project => <PublicationEditContent project={project} />}
    </QueryHandler>
  );
};

const PublicationEditContent: FC<{ project: ProjectViewResponse }> = ({ project }) => {
  const [patchProject, { isLoading }] = usePatchProjectMutation();

  const onSubmit = async (published: boolean) => {
    try {
      await patchProject({ projectId: project.id, body: { published } }).unwrap();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <div className='space-y-4'>
        <Card className='flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm'>
          <div className='flex-1'>
            <span className='text-sm font-medium'>Публикация проекта</span>
          </div>
          <div>
            <Switch
              disabled={isLoading}
              checked={project.published}
              onCheckedChange={it => onSubmit(it)}
            />
          </div>
        </Card>
      </div>
    </div>
  );
};
