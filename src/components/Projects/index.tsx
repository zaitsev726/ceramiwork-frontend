import { FC, useEffect, useState } from 'react';
import { ProjectInitialAdd } from './ProjectInitialAdd';
import { ProjectItem } from './ProjectCard';
import { Plus } from 'assets/icons';

import { useAppDispatch, useAppSelector } from 'store';
import { IProjectPreview } from "../../store/projects/root/types";
import { clearProjectCreation } from "../../store/projects/root/reducer";
import {ResponsiveGrid, AddGridItem, GridItem} from 'components/common/Collections/styles';
import {AuthUserPreviewPayload} from "../../store/auth/types";
import {useGetAllProjectsQuery} from "../../store/projects/root/api";
import {QueryHandler} from "../common/DataQuery";

export const ProjectsPage: FC = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);

  const isAdmin = authUserPreview.roles === 'ADMIN';

  const request = isAdmin ? {} : { published: true }

  const query = useGetAllProjectsQuery(request);

  return (
      <QueryHandler
          {...query}
          onRetry={query.refetch}
          errorComponent={<div>Не удалось загрузить проекты</div>}
      >
        {(page) => (
            <ProjectsPageContent
                projects={page.data} user={authUserPreview}
            />
        )}
      </QueryHandler>
  )
}

interface ProjectsPageContentProps {
  user: AuthUserPreviewPayload;
  projects: IProjectPreview[];
}

export const ProjectsPageContent: FC<ProjectsPageContentProps> = ({ user, projects }) => {
  const dispatch = useAppDispatch();

  const isAdmin = user.roles === 'ADMIN';

  const [isShowDraftModal, setShowDraftModal] = useState(false);

  return (
      <ResponsiveGrid minItemWidth={320} gap={24}>
        {isAdmin && (
            <AddGridItem
                onClick={() => {
                  dispatch(clearProjectCreation());
                  setShowDraftModal(true);
                }}
            >
              <Plus className='engineering-projects-cart__icon' />
            </AddGridItem>
        )}

        {projects?.map((item, key) => (
            <GridItem key={key}>
            <ProjectItem key={key} item={item} />
            </GridItem>
        ))}

        {isShowDraftModal && (
            <ProjectInitialAdd onClose={() => setShowDraftModal(false)} />
        )}
      </ResponsiveGrid>
  );
};