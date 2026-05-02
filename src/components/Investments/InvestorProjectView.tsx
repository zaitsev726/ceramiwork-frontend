import { FC } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { useFindProjectByIdQuery } from '@/clients/projects';
import { useFindAllInvestmentSharesQuery } from '@/clients/projects/shares';
import { useFindAllProjectStepsQuery } from '@/clients/projects/steps';
import {
  ProjectConstructionProgress
} from '@/components/Projects2/overview/common/constructionprogress/ProjectConstructionProgress';
import { ParticipantRoadmap, QuickActionCard } from '@/components/Projects2/overview/common/roadmap';
import { ProjectHeaderCard } from './components/ProjectHeaderCard';
import type { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import type { InvestmentShareViewPreview } from '@/clients/projects/shares/dto/response/InvestmentShareViewPreview';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, FileText, HardHat, Map } from 'lucide-react';
import { routesPath } from '@/routes';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';

/**
 * Страница просмотра проекта инвестора
 * Container: получает данные проекта, этапов и долей инвестора
 */
export const InvestorProjectView: FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();

  if (!projectId) {
    navigate(routesPath.portfolio);
    return null;
  }

  const projectQuery = useWrappedRTKQuery(useFindProjectByIdQuery(projectId));

  // Получаем все этапы проекта
  const stepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({
      projectId,
      pageNum: 0,
      pageSize: 1000
    })
  );

  return (
    <div className='min-h-screen bg-background'>
      <div className='container mx-auto p-6 space-y-8 max-w-7xl'>
        {/* Кнопка назад */}
        <Button
          variant='outline'
          onClick={() => navigate(routesPath.portfolio)}
          className='shadow-md hover:shadow-lg transition-all duration-300'>
          <ArrowLeft className='h-4 w-4 mr-2' />
          Назад к портфелю
        </Button>

        <QueryHandler {...projectQuery}>
          {(project: ProjectViewResponse) => (
            <QueryHandler {...stepsQuery}>
              {stepsData => {
                // Получаем ID всех этапов проекта
                const stepIds = stepsData.data.map(step => step.id);

                return (
                  <InvestorProjectViewWithShares
                    project={project}
                    stepIds={stepIds}
                    steps={stepsData.data}
                  />
                );
              }}
            </QueryHandler>
          )}
        </QueryHandler>
      </div>
    </div>
  );
};

interface InvestorProjectViewWithSharesProps {
  project: ProjectViewResponse;
  stepIds: string[];
  steps: any[];
}

/**
 * Компонент с загрузкой долей по ID этапов
 */
const InvestorProjectViewWithShares: FC<InvestorProjectViewWithSharesProps> = ({
  project,
  stepIds,
  steps
}) => {
  // Получаем доли инвестора для всех этапов проекта
  const sharesQuery = useWrappedRTKQuery(
    useFindAllInvestmentSharesQuery({
      stepsIds: stepIds,
      pageNum: 0,
      pageSize: 1000
    })
  );

  return (
    <QueryHandler {...sharesQuery}>
      {sharesData => (
        <InvestorProjectViewContent project={project} shares={sharesData.data} steps={steps} />
      )}
    </QueryHandler>
  );
};

interface InvestorProjectViewContentProps {
  project: ProjectViewResponse;
  shares: InvestmentShareViewPreview[];
  steps: any[];
}

/**
 * Presentation: отображение информации о проекте для инвестора
 */
const InvestorProjectViewContent: FC<InvestorProjectViewContentProps> = ({
  project,
  shares,
  steps
}) => {

  // Определяем, является ли проект траншевым (ДКП)
  const isTrancheProject = project.type === 'PURCHASE_AGREEMENT';

  return (
    <div className='space-y-8'>
      {/* Заголовок проекта с характеристиками и статистикой */}
      <ProjectHeaderCard project={project} shares={shares} steps={steps} />

      {/* Карточка быстрого действия */}
      <QuickActionCard projectId={project.id} />

      {/* Табы с разделами */}
      <Tabs defaultValue='construction' className='space-y-6'>
        <TabsList className='grid w-full grid-cols-3 h-auto p-1 bg-muted/50'>
          <TabsTrigger
            value='construction'
            className='data-[state=active]:bg-background data-[state=active]:shadow-md transition-all duration-300 py-3'>
            <HardHat className='h-4 w-4 mr-2' />
            Ход строительства
          </TabsTrigger>
          <TabsTrigger
            value='roadmap'
            className='data-[state=active]:bg-background data-[state=active]:shadow-md transition-all duration-300 py-3'>
            <Map className='h-4 w-4 mr-2' />
            Дорожная карта
          </TabsTrigger>
          <TabsTrigger
            value='documents'
            className='data-[state=active]:bg-background data-[state=active]:shadow-md transition-all duration-300 py-3'>
            <FileText className='h-4 w-4 mr-2' />
            Документы
          </TabsTrigger>
        </TabsList>

        {/* Ход строительства */}
        <TabsContent value='construction' className='mt-6'>
          <ProjectConstructionProgress projectId={project.id} />
        </TabsContent>

        {/* Дорожная карта участника */}
        <TabsContent value='roadmap' className='mt-6'>
          <ParticipantRoadmap projectId={project.id} />
        </TabsContent>

        {/* Документы инвестора */}
        <TabsContent value='documents' className='mt-6'>
          <Card className='shadow-xl'>
            <CardHeader className='bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border py-5'>
              <div className='flex items-center gap-3'>
                <div className='bg-primary/10 rounded-lg p-2'>
                  <FileText className='h-6 w-6 text-primary' />
                </div>
                <CardTitle className='text-xl font-bold text-foreground'>
                  Документы по проекту
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className='p-6'>
              {shares.filter(share => share.document).length === 0 ? (
                <div className='py-12 text-center'>
                  <FileText className='h-12 w-12 text-muted-foreground mx-auto mb-4' />
                  <p className='text-lg font-semibold text-foreground mb-2'>
                    Документы пока не загружены
                  </p>
                  <p className='text-muted-foreground'>Документы появятся после подписания долей</p>
                </div>
              ) : (
                <div className='grid md:grid-cols-2 gap-4'>
                  {shares
                    .filter(share => share.document)
                    .map(share => (
                      <DocumentCard key={share.id} share={share} isTrancheProject={isTrancheProject} />
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

/**
 * Карточка документа
 */
const DocumentCard: FC<{ share: InvestmentShareViewPreview; isTrancheProject: boolean }> = ({ share, isTrancheProject }) => {
  if (!share.document) return null;

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  return (
    <Card className='shadow-md hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary'>
      <CardContent className='p-4'>
        <div className='flex items-start justify-between gap-4'>
          <div className='flex items-start gap-3 flex-1'>
            <div className='w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0'>
              <FileText className='h-5 w-5 text-primary' />
            </div>
            <div className='flex-1 min-w-0'>
              <h4 className='font-semibold text-foreground mb-1 truncate'>
                {share.document.fileNameData.name}.{share.document.fileNameData.extension}
              </h4>
              <div className='space-y-1'>
                <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                  {!isTrancheProject && (
                    <>
                      <span>Доля #{share.publicId}</span>
                      <span>•</span>
                    </>
                  )}
                  <span>№{share.document.publicId}</span>
                </div>
                <p className='text-xs text-muted-foreground'>
                  Создан: {formatDate(share.document.timeGenerated)}
                </p>
              </div>
            </div>
          </div>

          <FilePreviewButton
            fileId={share.document.fileId}
            fileName={`${share.document.fileNameData.name}.${share.document.fileNameData.extension}`}
            variant='outline'
            size='sm'
            className='flex-shrink-0'
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestorProjectView;
