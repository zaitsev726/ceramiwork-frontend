import { FC, useState } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import {
  DocumentType,
  FundraisingStepResponse,
  FundraisingStepStatus,
  ProjectStepResponse,
  ProjectStepType,
  TrancheGroupStepStatus,
  TrancheResponse,
  useFindAllProjectDocumentTemplatesQuery,
  useFindAllProjectStepsQuery,
  useFindAllTranchesQuery
} from '@/clients/projects/steps';
import { TrancheCard } from '../shared/TrancheCard';
import { DocumentViewer } from '../shared/DocumentViewer';
import { ExpandableCard } from '../shared/ExpandableCard';
import { ActViewer } from '../shared/ActViewer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, ChevronDown, Eye, Info } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { RoadmapProjectType, WithProjectRoadmapType } from '../hooks/useProjectRoadmapType';
import { STEP_TYPE_META } from '../core/constants';
import { formatCurrency } from '../core/utils';

/**
 * Получить читаемое название статуса этапа
 */
const getStepStatusLabel = (status?: string): string => {
  if (!status) return '';
  
  switch (status) {
    case FundraisingStepStatus.NEW:
    case TrancheGroupStepStatus.NEW:
    case 'NEW':
      return 'Не начато';
    case FundraisingStepStatus.IN_PROGRESS:
    case TrancheGroupStepStatus.IN_PROGRESS:
    case 'IN_PROGRESS':
      return 'В процессе';
    case 'AWAITING_MONEY':
      return 'Ожидание оплаты';
    case FundraisingStepStatus.COMPLETED:
    case TrancheGroupStepStatus.COMPLETED:
    case 'COMPLETED':
      return 'Завершен';
    default:
      return status;
  }
};

interface RoadmapViewerProps {
  projectId: string;
}

/**
 * Контейнер для просмотра дорожной карты (режим PUBLIC_VIEW)
 * Автоматически определяет тип проекта и получает данные этапов
 */
export const RoadmapViewer: FC<RoadmapViewerProps> = ({ projectId }) => {
  return (
    <WithProjectRoadmapType
      projectId={projectId}
      fallbackMessage='Дорожная карта недоступна для этого проекта'>
      {({ projectType }) => (
        <RoadmapViewerContent projectId={projectId} projectType={projectType} />
      )}
    </WithProjectRoadmapType>
  );
};

interface RoadmapViewerContentProps {
  projectId: string;
  projectType: RoadmapProjectType;
}

/**
 * Презентационный компонент для отображения дорожной карты
 * Режим просмотра: только чтение, без возможности действий
 */
const RoadmapViewerContent: FC<RoadmapViewerContentProps> = ({ projectId, projectType }) => {
  const stepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({ projectId, pageNum: 0, pageSize: 100 })
  );

  return (
    <QueryHandler {...stepsQuery}>
      {stepsData => {
        const steps = stepsData.data;

        if (steps.length === 0) {
          return (
            <Card className='bg-muted/50'>
              <CardContent className='py-12'>
                <div className='text-center'>
                  <Eye className='h-12 w-12 mx-auto text-muted-foreground mb-4' />
                  <p className='text-lg text-muted-foreground'>Дорожная карта пока не заполнена</p>
                </div>
              </CardContent>
            </Card>
          );
        }

        return (
          <div className='space-y-6'>
            <Card className='bg-gradient-to-r from-background to-muted border-primary'>
              <CardHeader>
                <CardTitle className='text-2xl font-bold text-foreground flex items-center gap-2'>
                  <Eye className='h-6 w-6' />
                  Дорожная карта проекта
                </CardTitle>
                <p className='text-muted-foreground'>
                  Режим просмотра •{' '}
                  {projectType === 'FUNDRAISING' ? 'Долевой проект' : 'Траншевый проект'}
                </p>
              </CardHeader>
            </Card>

            {projectType === 'FUNDRAISING' ? (
              <FundraisingStepsView steps={steps} />
            ) : (
              <TrancheGroupsView steps={steps} />
            )}
          </div>
        );
      }}
    </QueryHandler>
  );
};

/**
 * Отображение этапов долевого проекта
 */
const FundraisingStepsView: FC<{ steps: ProjectStepResponse[] }> = ({ steps }) => {
  return (
    <div className='space-y-6'>
      {steps.map((step, stepIndex) => (
        <Card key={step.id} className='shadow-lg'>
          <CardHeader className='bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border py-5'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <div className='bg-primary/10 rounded-lg p-2'>
                  <Briefcase className='h-6 w-6 text-primary' />
                </div>
                <div>
                  <CardTitle className='text-xl font-bold text-foreground'>{step.title}</CardTitle>
                  <p className='text-sm text-muted-foreground mt-1'>Этап {stepIndex + 1}</p>
                </div>
              </div>
              {(step as FundraisingStepResponse).status && (
                <Badge variant='secondary' className='text-xs'>
                  {getStepStatusLabel((step as FundraisingStepResponse).status)}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className='space-y-6 pt-6'>
            <FundraisingStepDocuments stepId={step.id} projectId={step.projectId} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

/**
 * Документы для этапа долевого проекта
 */
const FundraisingStepDocuments: FC<{ stepId: string; projectId: string }> = ({
  stepId,
  projectId
}) => {
  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      stepId,
      projectId,
      projectStepType: ProjectStepType.FUNDRAISING,
      documentType: DocumentType.MAIN_DOCUMENT,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...templatesQuery}>
      {templatesData => (
        <DocumentViewer templates={templatesData.data} showTemplates={true} simplifiedView={true} />
      )}
    </QueryHandler>
  );
};

/**
 * Отображение траншевых групп и этапов LAND_PLOT
 */
const TrancheGroupsView: FC<{ steps: ProjectStepResponse[] }> = ({ steps }) => {
  return (
    <div className='space-y-8'>
      {steps.map((step, stepIndex) => {
        const isLandPlot = step.type === ProjectStepType.LAND_PLOT;

        return (
          <Card
            key={step.id}
            className={`shadow-lg border-l-4 ${
              isLandPlot ? 'border-l-accent' : 'border-l-primary'
            }`}>
            <CardHeader className='bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border py-5'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <div
                    className={`${isLandPlot ? 'bg-accent/10' : 'bg-primary/10'} rounded-lg p-2`}>
                    <span className='text-2xl'>
                      {isLandPlot
                        ? STEP_TYPE_META.LAND_PLOT.icon
                        : STEP_TYPE_META.TRANCHE_GROUP.icon}
                    </span>
                  </div>
                  <div>
                    <CardTitle className='text-xl font-bold text-foreground'>
                      {step.title}
                    </CardTitle>
                    <p className='text-sm text-muted-foreground mt-1'>
                      {isLandPlot
                        ? `Покупка земли ${stepIndex + 1}`
                        : `Группа траншей ${stepIndex + 1}`}
                    </p>
                  </div>
                </div>
                {(step as any).status && (
                  <Badge variant='secondary' className='text-xs'>
                    {getStepStatusLabel((step as any).status)}
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className='space-y-6 pt-6'>
              {isLandPlot ? (
                <LandPlotStepView step={step} />
              ) : (
                <>
                  <TrancheGroupDocuments stepId={step.id} projectId={step.projectId} />
                  <TranchesList trancheGroupId={step.id} projectId={step.projectId} />
                </>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

/**
 * Отображение этапа LAND_PLOT в публичном режиме
 */
const LandPlotStepView: FC<{ step: ProjectStepResponse }> = ({ step }) => {
  return (
    <div className='space-y-4'>
      {/* Информация о стоимости */}
      <div className='flex justify-between items-center p-4 bg-muted/30 rounded-lg'>
        <span className='text-muted-foreground font-medium'>Стоимость земельного участка:</span>
        <span className='font-bold text-foreground text-xl'>
          {formatCurrency((step as any).amount)}
        </span>
      </div>

      {/* Информация о процессе подписания */}
      <Card className='bg-accent/5 border-accent/20'>
        <CardContent className='pt-6'>
          <div className='flex items-start gap-3'>
            <Info className='h-5 w-5 text-accent-foreground mt-0.5 flex-shrink-0' />
            <div className='space-y-2'>
              <p className='font-medium text-accent-foreground'>О процессе подписания</p>
              <p className='text-sm text-muted-foreground leading-relaxed'>
                Подписание договора покупки земельного участка проходит через внешнюю систему
                электронного документооборота. После участия в проекте документы будут доступны в
                личном кабинете.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Шаблоны документов */}
      <LandPlotStepDocuments stepId={step.id} projectId={step.projectId} />
    </div>
  );
};

/**
 * Документы для этапа LAND_PLOT
 */
const LandPlotStepDocuments: FC<{ stepId: string; projectId: string }> = ({
  stepId,
  projectId
}) => {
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
        <div className='space-y-3'>
          <h4 className='text-sm font-semibold text-foreground'>Шаблоны документов</h4>
          <DocumentViewer
            templates={templatesData.data}
            showTemplates={true}
            simplifiedView={true}
          />
        </div>
      )}
    </QueryHandler>
  );
};

/**
 * Документы для траншевой группы
 */
const TrancheGroupDocuments: FC<{ stepId: string; projectId: string }> = ({
  stepId,
  projectId
}) => {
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
        <DocumentViewer templates={templatesData.data} showTemplates={true} simplifiedView={true} />
      )}
    </QueryHandler>
  );
};

/**
 * Компонент для отображения одного транша с возможностью раскрытия актов
 */
const TrancheWithActs: FC<{
  tranche: TrancheResponse;
  orderNumber: number;
  trancheGroupId: string;
  projectId: string;
}> = ({ tranche, orderNumber, trancheGroupId, projectId }) => {
  const getStatusBadge = (status: string) => {
    const statusConfig: Record<
      string,
      { label: string; variant: 'default' | 'secondary' | 'outline' }
    > = {
      NEW: { label: 'Новый', variant: 'secondary' },
      MONEY_COLLECTION: { label: 'Сбор средств', variant: 'default' },
      BUILDING_IN_PROGRESS: { label: 'Строительство', variant: 'default' },
      BUILDING_COMPLETED: { label: 'Завершено', variant: 'outline' },
      TRANCHE_AWAITS_SIGNING_ACT_BY_ADMIN: { label: 'Ожидание акта', variant: 'secondary' },
      COMPLETED: { label: 'Завершен', variant: 'outline' }
    };

    return statusConfig[status] || { label: status, variant: 'secondary' };
  };

  const statusConfig = getStatusBadge(tranche.status);

  return (
    <ExpandableCard collapseButtonText='Свернуть транш'>
      <ExpandableCard.Collapsed>
        <div className='flex items-center gap-3 flex-1 min-w-0'>
          <div className='flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm flex-shrink-0'>
            {orderNumber}
          </div>
          <div className='flex-1 min-w-0'>
            <div className='flex items-center gap-2 mb-1'>
              <h4 className='font-semibold text-foreground truncate'>{tranche.title}</h4>
              <Badge variant={statusConfig.variant} className='text-xs flex-shrink-0'>
                {statusConfig.label}
              </Badge>
            </div>
            <p className='text-sm text-muted-foreground'>{formatCurrency(tranche.amount)}</p>
          </div>
        </div>
      </ExpandableCard.Collapsed>

      <ExpandableCard.Expanded>
        {/* Информация о транше */}
        <TrancheCard tranche={tranche} mode='view' orderNumber={orderNumber} />

        {/* Блок с актами */}
        <div className='pt-4 mt-4 border-t border-accent/20'>
          <ActViewer stepId={trancheGroupId} trancheId={tranche.id} projectId={projectId} />
        </div>
      </ExpandableCard.Expanded>
    </ExpandableCard>
  );
};

/**
 * Список траншей в группе (сворачиваемый, по умолчанию свернут)
 * Каждый транш отображается с возможностью просмотра актов приема-передачи
 */
const TranchesList: FC<{ trancheGroupId: string; projectId: string }> = ({
  trancheGroupId,
  projectId
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const tranchesQuery = useWrappedRTKQuery(
    useFindAllTranchesQuery({
      stepId: trancheGroupId,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...tranchesQuery}>
      {tranchesData => {
        if (tranchesData.data.length === 0) {
          return (
            <Card className='bg-muted/50'>
              <CardContent className='py-6'>
                <p className='text-center text-muted-foreground'>Транши еще не добавлены</p>
              </CardContent>
            </Card>
          );
        }

        return (
          <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <div className='flex items-center justify-between'>
              <h3 className='text-lg font-semibold text-foreground'>
                Транши ({tranchesData.data.length})
              </h3>
              <CollapsibleTrigger asChild>
                <Button variant='ghost' size='sm' className='gap-2'>
                  {isOpen ? 'Скрыть' : 'Показать'}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </Button>
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className='mt-3'>
              <div className='space-y-3'>
                {tranchesData.data.map((tranche, index) => (
                  <TrancheWithActs
                    key={tranche.id}
                    tranche={tranche}
                    orderNumber={index + 1}
                    trancheGroupId={trancheGroupId}
                    projectId={projectId}
                  />
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      }}
    </QueryHandler>
  );
};

// Экспорт с новым именем согласно плану рефакторинга
export { RoadmapViewer as ViewerRoadmap };
