import React, { FC } from 'react';
import { ProjectsFilter } from '@/clients/projects/root/dto/data/ProjectsFilter';
import { useFindAllProjectsQuery } from '@/clients/projects/root/projectApi';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { ProjectCard } from '@/components/Projects2/list/card/v2';

export interface ProjectsListProps {
  parentsOnly?: boolean,
  parentId?: string,
}

export const ProjectsList: FC<ProjectsListProps> = ({
  parentsOnly = false,
  parentId
}) => {

  const projectsFilter = {
    parentsOnly: parentsOnly,
    parentId: parentId,
    pageSize: 100,
    pageNum: 0
  } as ProjectsFilter;

  const projectsQuery = useWrappedRTKQuery(
    useFindAllProjectsQuery(projectsFilter)
  ).flatMap(it => it.data);

  return (
    <QueryHandler {...projectsQuery}>
      {(projects) => {
        return (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 m-6'>
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        );
      }}
      </QueryHandler>
  );
}

