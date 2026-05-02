import { FC } from 'react';
import { useFindProjectByIdQuery } from '@/clients/projects/root/projectApi';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';

export const ProjectDescription: FC<{ projectId: string }> = ({ projectId }) => {
  const descriptionQuery = useWrappedRTKQuery(useFindProjectByIdQuery(projectId)).flatMap(
    it => it.description
  );

  return (
    <QueryHandler {...descriptionQuery}>
      {description => <ProjectDescriptionContent description={description} />}
    </QueryHandler>
  );
};

const ProjectDescriptionContent: FC<{ description: string }> = ({ description }) => {
  return (
    <div>
      <h3 className='text-xl font-semibold mb-4'>Подробное описание проекта</h3>
      <p className='text-muted-foreground leading-relaxed whitespace-pre-wrap mb-6'>
        {description || 'Подробное описание проекта не указано.'}
      </p>
    </div>
  );
};
