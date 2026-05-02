import React, { FC } from 'react';
import { CardContent } from '@/components/ui/card';
import { CreateProjectModal } from '@/components/Projects2/create';
import { ProjectsList } from '@/components/Projects2/list/ProjectsList';

export const EditChildProjects: FC<{projectId: string}> = ({projectId}) => {

  return (
    <CardContent>
        <CreateProjectModal parentProjectId={projectId} />
        <ProjectsList parentId={projectId} />
    </CardContent>
  )
}