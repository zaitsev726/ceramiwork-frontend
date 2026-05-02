/**
 * ParticipantRoadmap - Дорожная карта для участников проекта
 *
 * Рефакторинг: Использует StepRegistry для автоматического определения
 * компонентов для каждого типа этапа. Больше не содержит хардкод-логики.
 */

import { FC } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { ProjectStepResponse, useFindAllProjectStepsQuery } from '@/clients/projects/steps';
import { useFindAllInvestmentSharesQuery } from '@/clients/projects/shares';
import { useAppSelector } from '@/store';
import { Roles } from '@/store/auth/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';
import { RoadmapProjectType, WithProjectRoadmapType } from '../hooks/useProjectRoadmapType';
import { ParticipantStepCard } from './ParticipantStepCard';
import { UserRole } from '../core/types';

// =============================================================================
// Helper: Map Auth Role to Roadmap Role
// =============================================================================

const mapAuthRoleToRoadmapRole = (authRole: Roles): UserRole => {
  switch (authRole) {
    case Roles.ADMIN:
      return 'ADMIN';
    case Roles.CUSTOMER:
      return 'BUYER';
    case Roles.GUEST:
    default:
      return 'BUYER';
  }
};

// =============================================================================
// Main Component
// =============================================================================

interface ParticipantRoadmapProps {
  projectId: string;
  currentUserRole?: UserRole;
}

/**
 * Дорожная карта для участников проекта
 *
 * Автоматически определяет тип каждого этапа и рендерит
 * соответствующий Participant компонент из StepRegistry.
 */
export const ParticipantRoadmap: FC<ParticipantRoadmapProps> = ({ projectId, currentUserRole }) => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  const userRole = currentUserRole || mapAuthRoleToRoadmapRole(authUserPreview.roles);

  return (
    <WithProjectRoadmapType
      projectId={projectId}
      fallbackMessage='Дорожная карта недоступна для этого проекта'>
      {({ projectType, projectName }) => (
        <ParticipantRoadmapContent
          projectId={projectId}
          projectType={projectType}
          projectName={projectName}
          currentUserRole={userRole}
        />
      )}
    </WithProjectRoadmapType>
  );
};

// =============================================================================
// Content Component
// =============================================================================

interface ParticipantRoadmapContentProps {
  projectId: string;
  projectType: RoadmapProjectType;
  projectName: string;
  currentUserRole: UserRole;
}

const ParticipantRoadmapContent: FC<ParticipantRoadmapContentProps> = ({
  projectId,
  projectType,
  projectName,
  currentUserRole
}) => {
  const stepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({ projectId, pageNum: 0, pageSize: 100 })
  );

  return (
    <QueryHandler {...stepsQuery}>
      {stepsData => {
        const steps = stepsData.data;

        if (steps.length === 0) {
          return <EmptyRoadmapPlaceholder />;
        }

        return (
          <div className='space-y-6'>
            <RoadmapHeader projectType={projectType} projectName={projectName} />

            <StepsRenderer steps={steps} currentUserRole={currentUserRole} />
          </div>
        );
      }}
    </QueryHandler>
  );
};

// =============================================================================
// Empty State
// =============================================================================

const EmptyRoadmapPlaceholder: FC = () => (
  <Card className='bg-muted/50'>
    <CardContent className='py-12'>
      <div className='text-center'>
        <Users className='h-12 w-12 mx-auto text-muted-foreground mb-4' />
        <p className='text-lg text-muted-foreground'>Дорожная карта пока не настроена</p>
      </div>
    </CardContent>
  </Card>
);

// =============================================================================
// Roadmap Header
// =============================================================================

interface RoadmapHeaderProps {
  projectType: RoadmapProjectType;
  projectName: string;
}

const RoadmapHeader: FC<RoadmapHeaderProps> = ({ projectType, projectName }) => (
  <Card className='bg-gradient-to-r from-primary/10 to-accent/10 border-primary'>
    <CardHeader>
      <CardTitle className='text-2xl font-bold text-foreground flex items-center gap-2'>
        <Users className='h-6 w-6' />
        Дорожная карта проекта
      </CardTitle>
      <p className='text-muted-foreground'>
        Режим участника • {projectType === 'FUNDRAISING' ? 'Долевой проект' : 'Траншевый проект'}
      </p>
      <p className='text-sm text-muted-foreground/80'>Проект: {projectName}</p>
    </CardHeader>
  </Card>
);

// =============================================================================
// Steps Renderer - Universal Logic
// =============================================================================

interface StepsRendererProps {
  steps: ProjectStepResponse[];
  currentUserRole: UserRole;
}

/**
 * Универсальный рендерер этапов
 *
 * Для каждого этапа:
 * 1. Загружает доли участника
 * 2. Передает в ParticipantStepCard
 * 3. ParticipantStepCard сам определяет компонент через Registry
 */
const StepsRenderer: FC<StepsRendererProps> = ({ steps, currentUserRole }) => {
  return (
    <div className='space-y-6'>
      {steps.map(step => (
        <StepWithShares key={step.id} step={step} currentUserRole={currentUserRole} />
      ))}
    </div>
  );
};

// =============================================================================
// Step With Shares - Data Fetcher
// =============================================================================

interface StepWithSharesProps {
  step: ProjectStepResponse;
  currentUserRole: UserRole;
}

/**
 * Обертка для загрузки долей участника для конкретного этапа
 */
const StepWithShares: FC<StepWithSharesProps> = ({ step, currentUserRole }) => {
  const sharesQuery = useWrappedRTKQuery(
    useFindAllInvestmentSharesQuery({
      stepsIds: [step.id],
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...sharesQuery}>
      {sharesData => {
        const shares = sharesData.data;

        return <ParticipantStepCard step={step} shares={shares} userRole={currentUserRole} />;
      }}
    </QueryHandler>
  );
};
