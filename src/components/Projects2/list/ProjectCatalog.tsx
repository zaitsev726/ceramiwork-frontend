import React, { FC } from 'react';
import { ProjectsList } from '@/components/Projects2/list/ProjectsList';
import { CreateProjectModal } from '@/components/Projects2/create';
import { useAppSelector } from '@/store';

export const ProjectCatalog: FC = () => {

  const { authUserPreview } = useAppSelector(state => state.auth);

  const isAdmin = authUserPreview.roles === 'ADMIN';

  return (
    <div className="container mx-auto p-6">
      <div className='grid grid-cols-2'>
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Каталог инвестиционных проектов</h1>
          <p className="text-secondary-foreground">Инвестируйте в недвижимость с гарантированной доходностью</p>
        </div>
        {isAdmin && (
          <div className="mb-6 flex justify-end">
              <CreateProjectModal />
          </div>
        )}
      </div>
      <ProjectsList parentsOnly={true} />
    </div>
  );
}