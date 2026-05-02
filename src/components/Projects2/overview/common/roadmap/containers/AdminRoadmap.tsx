import { FC, useState } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import {
  DocumentType,
  ProjectStepResponse,
  ProjectStepType,
  useDeleteProjectStepMutation,
  useFindAllProjectDocumentTemplatesQuery,
  useFindAllProjectStepsQuery,
  useFindAllTranchesQuery
} from '@/clients/projects/steps';
import { StepCreator, TrancheManager } from '../steps/tranche-group/components';
import { StepCard } from '../shared/StepCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, FileText, Settings } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alerts';
import { RoadmapProjectType, WithProjectRoadmapType } from '../hooks/useProjectRoadmapType';
import { BaseTemplateUploader } from '../shared';

interface AdminRoadmapProps {
  projectId: string;
}

interface AdminRoadmapContentProps {
  projectId: string;
  projectType: RoadmapProjectType;
  projectName: string;
}

/**
 * Главный компонент редактора дорожной карты для администратора
 * Режим ADMIN_EDIT - заполнение дорожной карты до публикации проекта
 */
export const AdminRoadmap: FC<AdminRoadmapProps> = ({ projectId }) => {
  return (
    <WithProjectRoadmapType projectId={projectId}>
      {({ projectType, projectName }) => (
        <AdminRoadmapContent
          projectId={projectId}
          projectType={projectType}
          projectName={projectName}
        />
      )}
    </WithProjectRoadmapType>
  );
};

/**
 * Контент редактора дорожной карты
 */
const AdminRoadmapContent: FC<AdminRoadmapContentProps> = ({
  projectId,
  projectType,
  projectName
}) => {
  const stepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({ projectId, pageNum: 0, pageSize: 100 })
  );

  return (
    <div className='space-y-6'>
      <Card className='bg-gradient-to-r from-primary/10 to-accent/10 border-primary'>
        <CardHeader>
          <CardTitle className='text-2xl font-bold text-foreground flex items-center gap-2'>
            <Settings className='h-6 w-6' />
            Настройка дорожной карты
          </CardTitle>
          <p className='text-muted-foreground'>
            Режим редактирования •{' '}
            {projectType === 'FUNDRAISING' ? 'Долевой проект' : 'Траншевый проект'}
          </p>
          <p className='text-sm text-muted-foreground/80'>Проект: {projectName}</p>
        </CardHeader>
      </Card>

      <Alert>
        <AlertCircle className='h-4 w-4' />
        <AlertTitle>Важно</AlertTitle>
        <AlertDescription>
          Заполните дорожную карту перед публикацией проекта. После публикации редактирование будет
          ограничено.
        </AlertDescription>
      </Alert>

      <QueryHandler {...stepsQuery}>
        {stepsData => {
          const hasLandPlot = stepsData.data.some(s => s.type === ProjectStepType.LAND_PLOT);
          const hasTrancheGroup = stepsData.data.some(
            s => s.type === ProjectStepType.TRANCHE_GROUP
          );
          const isMixedProject = hasLandPlot || hasTrancheGroup;

          return projectType === 'FUNDRAISING' ? (
            <FundraisingEditor projectId={projectId} steps={stepsData.data} />
          ) : (
            <TrancheGroupEditor
              projectId={projectId}
              steps={stepsData.data}
              allowMixedTypes={isMixedProject || stepsData.data.length === 0}
            />
          );
        }}
      </QueryHandler>
    </div>
  );
};

/**
 * Редактор для долевых проектов
 */
const FundraisingEditor: FC<{ projectId: string; steps: ProjectStepResponse[] }> = ({
  projectId,
  steps
}) => {
  const [deleteStep] = useDeleteProjectStepMutation();
  const [editingStep, setEditingStep] = useState<ProjectStepResponse | null>(null);

  const handleDeleteStep = async (stepId: string) => {
    if (!confirm('Удалить этап? Это действие нельзя отменить.')) return;

    try {
      await deleteStep(stepId).unwrap();
    } catch (error) {
      console.error('Ошибка при удалении этапа:', error);
    }
  };

  const handleEditStep = (stepId: string) => {
    const step = steps.find(s => s.id === stepId);
    if (step) {
      setEditingStep(step);
    }
  };

  const handleEditSuccess = () => {
    setEditingStep(null);
  };

  return (
    <div className='space-y-6'>
      {editingStep ? (
        <StepCreator
          projectId={projectId}
          projectType='FUNDRAISING'
          stepToEdit={editingStep}
          onSuccess={handleEditSuccess}
        />
      ) : (
        <StepCreator projectId={projectId} projectType='FUNDRAISING' />
      )}

      {steps.length > 0 && (
        <div className='space-y-6'>
          <h2 className='text-xl font-semibold text-foreground'>
            Этапы сбора средств ({steps.length})
          </h2>

          {steps.map((step, index) => (
            <Card key={step.id} className='shadow-lg'>
              <CardHeader className='bg-muted/30'>
                <CardTitle className='text-lg font-semibold text-foreground'>
                  Этап {index + 1}
                </CardTitle>
              </CardHeader>
              <CardContent className='space-y-6 pt-6'>
                <StepCard
                  step={step}
                  mode='edit'
                  onEdit={handleEditStep}
                  onDelete={handleDeleteStep}
                />

                <FundraisingStepTemplates
                  stepId={step.id}
                  projectId={projectId}
                  stepType={step.type}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {steps.length === 0 && (
        <Card className='bg-muted/50'>
          <CardContent className='py-12'>
            <p className='text-center text-muted-foreground'>Создайте первый этап сбора средств</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

/**
 * Шаблоны для этапа долевого проекта
 */
const FundraisingStepTemplates: FC<{
  stepId: string;
  projectId: string;
  stepType: ProjectStepType;
}> = ({ stepId, projectId, stepType }) => {
  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      stepId,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...templatesQuery}>
      {templatesData => (
        <div className='space-y-4'>
          <BaseTemplateUploader
            stepId={stepId}
            projectId={projectId}
            stepType={stepType}
            templates={templatesData.data.filter(
              t => t.documentType === DocumentType.MAIN_DOCUMENT
            )}
            documentType={DocumentType.MAIN_DOCUMENT}
            title='Шаблоны договора долевого участия для этапа'
            icon={FileText}
            borderColor='border-l-primary'
            iconColor='text-primary'
            uploadButtonColor='bg-primary text-primary-foreground'
          />

          <BaseTemplateUploader
            stepId={stepId}
            projectId={projectId}
            stepType={stepType}
            templates={templatesData.data.filter(t => t.documentType === DocumentType.BILL)}
            documentType={DocumentType.BILL}
            title='Шаблоны счетов'
            icon={FileText}
            borderColor='border-l-primary'
            iconColor='text-primary'
            uploadButtonColor='bg-primary text-primary-foreground'
          />
        </div>
      )}
    </QueryHandler>
  );
};

/**
 * Редактор для траншевых проектов (включая смешанные проекты с LAND_PLOT)
 */
const TrancheGroupEditor: FC<{
  projectId: string;
  steps: ProjectStepResponse[];
  allowMixedTypes?: boolean;
}> = ({ projectId, steps, allowMixedTypes = false }) => {
  const [deleteStep] = useDeleteProjectStepMutation();
  const [editingStep, setEditingStep] = useState<ProjectStepResponse | null>(null);

  const handleDeleteStep = async (stepId: string, stepType: string) => {
    const confirmMessage =
      stepType === 'LAND_PLOT'
        ? 'Удалить этап покупки земли? Это действие нельзя отменить.'
        : 'Удалить группу траншей? Это действие нельзя отменить.';

    if (!confirm(confirmMessage)) return;

    try {
      await deleteStep(stepId).unwrap();
    } catch (error) {
      console.error('Ошибка при удалении:', error);
    }
  };

  const handleEditStep = (stepId: string) => {
    const step = steps.find(s => s.id === stepId);
    if (step) {
      setEditingStep(step);
    }
  };

  const handleEditSuccess = () => {
    setEditingStep(null);
  };

  const creatorProjectType = editingStep
    ? editingStep.type === 'LAND_PLOT'
      ? 'LAND_PLOT'
      : 'TRANCHE_GROUP'
    : 'TRANCHE_GROUP';

  return (
    <div className='space-y-6'>
      {editingStep ? (
        <StepCreator
          projectId={projectId}
          projectType={creatorProjectType as any}
          stepToEdit={editingStep}
          onSuccess={handleEditSuccess}
        />
      ) : (
        <StepCreator
          projectId={projectId}
          projectType='TRANCHE_GROUP'
          allowTypeSelection={allowMixedTypes}
        />
      )}

      {steps.length > 0 && (
        <div className='space-y-8'>
          <h2 className='text-xl font-semibold text-foreground'>Этапы проекта ({steps.length})</h2>

          {steps.map((step, stepIndex) => {
            const isLandPlot = step.type === ProjectStepType.LAND_PLOT;

            return (
              <Card
                key={step.id}
                className={`shadow-lg border-l-4 ${
                  isLandPlot ? 'border-l-accent' : 'border-l-primary'
                }`}>
                <CardHeader className='bg-muted/30'>
                  <CardTitle className='text-lg font-semibold text-foreground'>
                    {isLandPlot ? `Покупка земли ${stepIndex + 1}` : `Группа ${stepIndex + 1}`}
                  </CardTitle>
                </CardHeader>
                <CardContent className='space-y-6 pt-6'>
                  <StepCard
                    step={step}
                    mode='edit'
                    onEdit={handleEditStep}
                    onDelete={stepId => handleDeleteStep(stepId, step.type)}
                  />

                  {!isLandPlot && (
                    <>
                      <TrancheGroupTemplates
                        stepId={step.id}
                        projectId={projectId}
                        stepType={step.type}
                      />

                      <TrancheGroupTranches projectId={projectId} trancheGroupId={step.id} />
                    </>
                  )}

                  {isLandPlot && (
                    <LandPlotStepTemplates
                      stepId={step.id}
                      projectId={projectId}
                      stepType={step.type}
                    />
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {steps.length === 0 && (
        <Card className='bg-muted/50'>
          <CardContent className='py-12'>
            <p className='text-center text-muted-foreground'>Создайте первую группу траншей</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

/**
 * Шаблоны для этапа LAND_PLOT
 */
const LandPlotStepTemplates: FC<{
  stepId: string;
  projectId: string;
  stepType: ProjectStepType;
}> = ({ stepId, projectId, stepType }) => {
  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      stepId,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <div className='space-y-4'>
      <h3 className='text-lg font-semibold text-foreground mb-3'>
        Шаблоны документов покупки земли
      </h3>

      <QueryHandler {...templatesQuery}>
        {templatesData => (
          <div className='space-y-4'>
            <BaseTemplateUploader
              stepId={stepId}
              projectId={projectId}
              stepType={stepType}
              templates={templatesData.data.filter(
                t => t.documentType === DocumentType.MAIN_DOCUMENT
              )}
              documentType={DocumentType.MAIN_DOCUMENT}
              title='Шаблон договора покупки земли'
              icon={FileText}
              borderColor='border-l-primary'
              iconColor='text-primary'
              uploadButtonColor='bg-primary text-primary-foreground'
            />

            <BaseTemplateUploader
              stepId={stepId}
              projectId={projectId}
              stepType={stepType}
              templates={templatesData.data.filter(t => t.documentType === DocumentType.BILL)}
              documentType={DocumentType.BILL}
              title='Шаблоны счетов для оплаты земли'
              icon={FileText}
              borderColor='border-l-primary'
              iconColor='text-primary'
              uploadButtonColor='bg-primary text-primary-foreground'
            />
          </div>
        )}
      </QueryHandler>
    </div>
  );
};

/**
 * Шаблоны для группы траншей
 */
const TrancheGroupTemplates: FC<{
  stepId: string;
  projectId: string;
  stepType: ProjectStepType;
}> = ({ stepId, projectId, stepType }) => {
  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      stepId,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <div className='space-y-4'>
      <h3 className='text-lg font-semibold text-foreground mb-3'>Шаблоны документов группы</h3>

      <QueryHandler {...templatesQuery}>
        {templatesData => (
          <div className='space-y-4'>
            <BaseTemplateUploader
              stepId={stepId}
              projectId={projectId}
              stepType={stepType}
              templates={templatesData.data.filter(
                t => t.documentType === DocumentType.MAIN_DOCUMENT
              )}
              documentType={DocumentType.MAIN_DOCUMENT}
              title='Шаблоны основного договора для группы траншей'
              icon={FileText}
              borderColor='border-l-primary'
              iconColor='text-primary'
              uploadButtonColor='bg-primary text-primary-foreground'
            />

            <BaseTemplateUploader
              stepId={stepId}
              projectId={projectId}
              stepType={stepType}
              templates={templatesData.data.filter(t => t.documentType === DocumentType.BILL)}
              documentType={DocumentType.BILL}
              title='Шаблоны счетов для траншей группы'
              icon={FileText}
              borderColor='border-l-primary'
              iconColor='text-primary'
              uploadButtonColor='bg-primary text-primary-foreground'
            />
          </div>
        )}
      </QueryHandler>
    </div>
  );
};

/**
 * Транши в группе
 */
const TrancheGroupTranches: FC<{ projectId: string; trancheGroupId: string }> = ({
  projectId,
  trancheGroupId
}) => {
  const tranchesQuery = useWrappedRTKQuery(
    useFindAllTranchesQuery({
      stepId: trancheGroupId,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...tranchesQuery}>
      {tranchesData => (
        <TrancheManager
          projectId={projectId}
          trancheGroupId={trancheGroupId}
          tranches={tranchesData.data}
        />
      )}
    </QueryHandler>
  );
};

// Обратная совместимость
export { AdminRoadmap as AdminRoadmapEditor };
