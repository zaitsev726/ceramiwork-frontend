import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PublicationEdit } from '@/components/Projects2/edit/PublicationEdit';
import { useParams } from 'react-router';
import { DeleteProject } from '@/components/Projects2/edit/DeleteProject';
import { EditRootProject } from '@/components/Projects2/edit/EditRootProject';
import { BackButton } from '@/components/common/BackButton';
import { EditProjectGallery } from '@/components/Projects2/edit/EditProjectGallery';
import { EditProjectInvestmentCharacteristics } from '@/components/Projects2/edit/EditProjectInvestmentCharacteristics';
import { EditProjectAttachments } from '@/components/Projects2/edit/EditProjectAttachments';
import { EditChildProjects } from '@/components/Projects2/edit/EditChildProjects';
import { EditProjectConstructionProgress } from './EditProjectConstructionProgress';
import { RoadmapContainer } from '../overview/common/roadmap';

export default function ProjectEditPage() {
  const { projectId = '' } = useParams();

  return (
    <div className='container mx-auto p-6 '>
      <Card>
        <CardHeader>
          <div className='flex items-start justify-between gap-6'>
            <BackButton />

            <div className='flex flex-col gap-6'>
              <CardTitle className='text-4xl'>Редактирование проекта</CardTitle>
              <PublicationEdit projectId={projectId} />
            </div>

            <DeleteProject projectId={projectId} />
          </div>
        </CardHeader>
        <Separator />

        <CardContent>
          <Tabs defaultValue='overview' className='w-full'>
            <TabsList className='grid w-full grid-cols-7'>
              <TabsTrigger value='overview'>Общая информация</TabsTrigger>
              <TabsTrigger value='images'>Галерея</TabsTrigger>
              <TabsTrigger value='invest'>Инвестиционные показатели</TabsTrigger>
              <TabsTrigger value='roadmap'>Дорожная карта</TabsTrigger>
              <TabsTrigger value='progress'>Ход строительства</TabsTrigger>
              <TabsTrigger value='attachments'>Приложенные файлы</TabsTrigger>
              <TabsTrigger value='children'>Вложенные проекты</TabsTrigger>
            </TabsList>

            <TabsContent value='overview' className='mt-6'>
              <EditRootProject projectId={projectId} />
            </TabsContent>
            <TabsContent value='images' className='mt-6'>
              <EditProjectGallery projectId={projectId} />
            </TabsContent>
            <TabsContent value='invest' className='mt-6'>
              <EditProjectInvestmentCharacteristics projectId={projectId} />
            </TabsContent>
            <TabsContent value='progress' className='mt-6'>
              <EditProjectConstructionProgress projectId={projectId} />
            </TabsContent>
            <TabsContent value='roadmap' className='mt-6'>
              <RoadmapContainer projectId={projectId} mode='ADMIN_EDIT' />
            </TabsContent>
            <TabsContent value='attachments' className='mt-6'>
              <EditProjectAttachments projectId={projectId} />
            </TabsContent>
            <TabsContent value='children' className='mt-6'>
              <EditChildProjects projectId={projectId} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
