import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { routesPath } from '@/routes';
import {
  ParticipationType,
  ProjectStepType,
  TrancheGroupStepStatus,
  useFindAllProjectStepsQuery
} from '@/clients/projects/steps';
import type { TrancheGroupResponse } from '@/clients/projects/steps/dto/response/TrancheGroupResponse';
import { useCreateInvestmentShareMutation } from '@/clients/projects/shares';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CheckCircle2, Info, ShoppingCart, TrendingUp } from 'lucide-react';
import { useFindProjectByIdQuery } from '@/clients/projects';
import type { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import {
  DocumentTemplatesList,
  InfoItem,
  NextStepsList,
  ParticipationInfoCard,
  ParticipationTypeSelector,
  useParticipationValidation
} from '../../common/participation';

interface BuyPurchaseAgreementProjectModalProps {
  projectId: string;
}

/**
 * Модальное окно покупки недолевого (траншевого) проекта
 * Container: получает данные о первом этапе проекта
 */
export const BuyPurchaseAgreementProjectModal: FC<BuyPurchaseAgreementProjectModalProps> = ({
  projectId
}) => {
  const [open, setOpen] = useState(false);

  // Получаем данные проекта
  const projectQuery = useWrappedRTKQuery(useFindProjectByIdQuery(projectId));

  // Получаем первый этап проекта (группу траншей)
  const stepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({
      projectId,
      pageNum: 0,
      pageSize: 1
    })
  );

  return (
    <QueryHandler {...stepsQuery}>
      {stepsData => {
        // Фильтруем только этапы типа TRANCHE_GROUP или LAND_PLOT
        const trancheSteps = stepsData.data.filter(
          step =>
            step.type === ProjectStepType.TRANCHE_GROUP || step.type === ProjectStepType.LAND_PLOT
        ) as TrancheGroupResponse[];
        const firstStep = trancheSteps[0];

        // Показываем информацию если нет этапа или этап уже начат
        if (!firstStep) {
          return (
            <Card className='bg-muted/50 border border-dashed border-border/50'>
              <CardContent className='py-3 px-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0'>
                    <Info className='h-4 w-4 text-muted-foreground' />
                  </div>
                  <p className='text-sm font-medium text-muted-foreground'>
                    Этапы проекта еще не созданы
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        }

        if (firstStep.status !== TrancheGroupStepStatus.NEW) {
          return (
            <Card className='border-l-4 border-l-primary bg-gradient-to-r from-primary/5 to-accent/5'>
              <CardContent className='py-3 px-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0'>
                    <CheckCircle2 className='h-4 w-4 text-primary' />
                  </div>
                  <p className='text-sm font-medium text-foreground flex-1'>Проект уже запущен</p>
                  <Badge variant='outline' className='text-xs flex-shrink-0'>
                    {firstStep.status === TrancheGroupStepStatus.IN_PROGRESS
                      ? 'В процессе'
                      : 'Завершен'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        }

        return (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                size='lg'
                className='shadow-lg hover:shadow-xl transition-all duration-300'
                onClick={() => setOpen(true)}>
                <ShoppingCart className='h-5 w-5 mr-2' />
                Принять участие в проекте
              </Button>
            </DialogTrigger>
            <DialogContent className='!max-w-5xl max-h-[90vh]'>
              <QueryHandler {...projectQuery}>
                {(projectData: ProjectViewResponse) => (
                  <BuyPurchaseAgreementModalContent
                    projectId={projectId}
                    projectName={projectData.title}
                    projectPrice={projectData.investmentCharacteristics?.totalPrice ?? 0}
                    firstStep={firstStep}
                    onClose={() => setOpen(false)}
                  />
                )}
              </QueryHandler>
            </DialogContent>
          </Dialog>
        );
      }}
    </QueryHandler>
  );
};

interface BuyPurchaseAgreementModalContentProps {
  projectId: string;
  projectName: string;
  projectPrice: number;
  firstStep: any;
  onClose: () => void;
}

/**
 * Presentation: отображение формы участия в проекте
 */
const BuyPurchaseAgreementModalContent: FC<BuyPurchaseAgreementModalContentProps> = ({
  projectId,
  projectName,
  projectPrice,
  firstStep,
  onClose
}) => {
  const navigate = useNavigate();
  const [participationType, setParticipationType] = useState<ParticipationType>(
    ParticipationType.INDIVIDUAL
  );

  const [createShare, { isLoading: isCreating }] = useCreateInvestmentShareMutation();
  const { getButtonText, redirectIfNeeded } = useParticipationValidation();

  const handleParticipate = async () => {
    // Проверка и редирект если нужно
    if (redirectIfNeeded(participationType)) {
      return;
    }

    try {
      await createShare({
        stepId: firstStep.id,
        participationType
      }).unwrap();

      onClose();

      // Перенаправляем на страницу проекта в ЛК инвестора
      navigate(routesPath.portfolioProject.replace(':projectId', projectId));

      // TODO: Показать уведомление об успехе
    } catch (error) {
      console.error('Ошибка при создании участия:', error);
      // TODO: Показать уведомление об ошибке
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const nextSteps = [
    'Ознакомьтесь с документами',
    'Подтвердите участие в проекте',
    'Подпишите документы через ЭДО',
    'Произведите оплату согласно графику'
  ];

  return (
    <>
      <DialogHeader>
        <DialogTitle className='text-2xl font-bold text-foreground flex items-center gap-3'>
          <TrendingUp className='h-6 w-6 text-primary' />
          Участие в проекте по договору купли-продажи
        </DialogTitle>
        <DialogDescription className='text-base'>
          Выберите тип участия и ознакомьтесь с необходимыми документами
        </DialogDescription>
      </DialogHeader>

      <ScrollArea className='max-h-[calc(90vh-200px)] pr-4'>
        <div className='grid lg:grid-cols-[1fr_1fr] gap-8 mt-6'>
          {/* Левая колонка - Тип участника и документы */}
          <div className='space-y-6'>
            <ParticipationTypeSelector value={participationType} onChange={setParticipationType} />

            <DocumentTemplatesList projectId={projectId} participationType={participationType} />
          </div>

          {/* Правая колонка - Информация об участии */}
          <div className='space-y-6'>
            <ParticipationInfoCard
              projectName={projectName}
              participationType={participationType}
              infoItems={
                <InfoItem label='Стоимость' value={formatCurrency(projectPrice)} highlight />
              }
              nextSteps={<NextStepsList steps={nextSteps} />}
            />
          </div>
        </div>
      </ScrollArea>

      {/* Футер с кнопками */}
      <div className='flex items-center justify-between pt-6 border-t border-border'>
        <Button variant='outline' size='lg' onClick={onClose} disabled={isCreating}>
          Отменить
        </Button>
        <Button
          size='lg'
          onClick={handleParticipate}
          disabled={isCreating}
          className='shadow-lg hover:shadow-xl transition-all duration-300 min-w-[200px]'>
          {typeof getButtonText(participationType, isCreating) === 'string' ? (
            getButtonText(participationType, isCreating)
          ) : (
            <>
              <CheckCircle2 className='h-5 w-5 mr-2' />
              {getButtonText(participationType, isCreating)}
            </>
          )}
        </Button>
      </div>
    </>
  );
};
