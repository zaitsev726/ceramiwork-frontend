import { FC, useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { isChild } from '@/components/Projects2/utils/projectUtils';
import { ProjectDescription } from '@/components/Projects2/overview/common/ProjectDescription';
import { ProjectAttachments } from '@/components/Projects2/overview/common/ProjectAttachments';
import { ProjectsList } from '@/components/Projects2/list/ProjectsList';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { useFindProjectByIdQuery } from '@/clients/projects/root/projectApi';
import { QueryHandler } from '@/components/common/DataQuery';
import { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import { ProjectConstructionProgress } from './common/constructionprogress';
import { RoadmapContainer } from './common/roadmap';

export const ProjectTabs: FC<{ projectId: string }> = ({ projectId }) => {
  const projectQuery = useFindProjectByIdQuery(projectId);

  return (
    <Card>
      <CardContent className='p-6'>
        <QueryHandler {...projectQuery}>
          {project => <ProjectTabsContent project={project} />}
        </QueryHandler>
      </CardContent>
    </Card>
  );
};

const ProjectTabsContent: FC<{ project: ProjectViewResponse }> = ({ project }) => {
  const isChildProject = isChild(project.type);
  const defaultTab = isChildProject ? 'details' : 'children';

  // Controlled state для активной вкладки
  const [activeTab, setActiveTab] = useState(defaultTab);

  // Обновляем активную вкладку при изменении проекта
  useEffect(() => {
    setActiveTab(defaultTab);
  }, [project.id, defaultTab]); // Зависимость от project.id гарантирует обновление при смене проекта

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className='w-full'>
      <TabsList className='flex w-full flex-row'>
        {!isChildProject && <TabsTrigger value='children'>Вложенные проекты</TabsTrigger>}
        <TabsTrigger value='details'>Подробно</TabsTrigger>
        {isChildProject && <TabsTrigger value='roadmap'>Дорожная карта</TabsTrigger>}
        <TabsTrigger value='progress'>Ход строительства</TabsTrigger>
        <TabsTrigger value='documents'>Документы</TabsTrigger>
      </TabsList>

      {!isChildProject && (
        <TabsContent value='children' className='mt-6'>
          <div className='space-y-6'>
            <div>
              <h3 className='text-2xl font-bold text-foreground mb-2 flex items-center gap-3'>
                Вложенные проекты
              </h3>
              <p className='text-muted-foreground'>
                Ниже — проекты, в которые можно инвестировать отдельно.
              </p>
            </div>
            <ProjectsList parentId={project.id} />
          </div>
        </TabsContent>
      )}

      <TabsContent value='details' className='mt-6'>
        <ProjectDescription projectId={project.id} />
      </TabsContent>

      <TabsContent value='roadmap' className='mt-6'>
        <RoadmapContainer projectId={project.id} mode='PUBLIC_VIEW' />
      </TabsContent>

      <TabsContent value='progress' className='mt-6'>
        <ProjectConstructionProgress projectId={project.id} />
      </TabsContent>

      <TabsContent value='documents' className='mt-6'>
        <ProjectAttachments projectId={project.id} />
      </TabsContent>
    </Tabs>
  );
};

const projectData = {
  roadmap: [
    { quarter: 'Q1 2024', title: 'Завершение проектирования', status: 'done' },
    { quarter: 'Q3 2024', title: 'Заключение договоров с подрядчиками', status: 'in-progress' },
    { quarter: 'Q1 2025', title: 'Начало строительства очереди 1', status: 'pending' }
  ]
};

const getRoadmapStatusText = (status: string) => {
  switch (status) {
    case 'done':
      return 'Сделано';
    case 'in-progress':
      return 'В процессе';
    case 'pending':
      return 'Не сделано';
    default:
      return status;
  }
};

const getRoadmapIcon = (status: string) => {
  switch (status) {
    case 'done':
      return <CheckCircle2 className='h-5 w-5 text-green-600' />;
    case 'in-progress':
      return <Clock className='h-5 w-5 text-yellow-600' />;
    case 'pending':
      return <XCircle className='h-5 w-5 text-gray-400' />;
    default:
      return <XCircle className='h-5 w-5 text-gray-400' />;
  }
};
