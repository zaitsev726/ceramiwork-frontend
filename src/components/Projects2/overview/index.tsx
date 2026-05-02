import { FC } from 'react';
import { useParams } from 'react-router';
import { ProjectInvestmentCharacteristics } from '@/components/Projects2/overview/common/ProjectInvestmentCharacteristics';
import { ProjectHeading } from '@/components/Projects2/overview/common/ProjectHeading';
import { ParentProject } from '@/components/Projects2/overview/child/ParentProject';
import { ProjectGallery } from '@/components/Projects2/overview/common/ProjectGallery';
import { ProjectTabs } from '@/components/Projects2/overview/ProjectTabs';
import { ParticipationBlock } from '@/components/Projects2/overview/ParticipationBlock';

export const ProjectPage: FC = () => {
  const { projectId = '' } = useParams();

  return (
    <div className='min-h-screen bg-background'>
      <div className='container mx-auto px-6 py-8 grid grid-flow-rows gap-2 lg:gap-8'>
        <ProjectHeading projectId={projectId} />

        <div className='grid grid-cols-3 gap-6'>
          <div className='col-span-2'>
            <ProjectGallery projectId={projectId} />
          </div>
          <div className='flex flex-col gap-2'>
            <ProjectInvestmentCharacteristics projectId={projectId} />
            <ParticipationBlock projectId={projectId}/>
          </div>
        </div>

        <ParentProject projectId={projectId} />

        <ProjectTabs projectId={projectId} />
      </div>
    </div>
  );
};
