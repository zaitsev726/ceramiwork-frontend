import { FC, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { routesPath } from '@/routes';
import {
  ParticipationType,
  ProjectStepType,
  useFindAllProjectStepsQuery
} from '@/clients/projects/steps';
import {
  useCreateInvestmentShareMutation,
  useGetInvestmentShareStatisticsQuery
} from '@/clients/projects/shares';
import { useFindProjectByIdQuery } from '@/clients/projects';
import type { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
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
import { ScrollArea } from '@/components/ui/scroll-area';
import { NumberInput } from '@/components/ui/custom/MonetaryInput';
import { Label } from '@/components/ui/label';
import { CheckCircle2, DollarSign, Info, Percent, TrendingUp, Wallet } from 'lucide-react';
import {
  DocumentTemplatesList,
  InfoItem,
  ParticipationInfoCard,
  ParticipationTypeSelector,
  useParticipationValidation
} from '../../common/participation';

interface BuyLoanProjectModalProps {
  projectId: string;
}

/**
 * Модальное окно участия в долевом проекте (FUNDRAISING)
 * Container: получает данные проекта и этапа сбора средств
 */
export const BuyLoanProjectModal: FC<BuyLoanProjectModalProps> = ({ projectId }) => {
  const [open, setOpen] = useState(false);

  // Проверяем доступность участия через статистику
  const projectStepsQuery = useWrappedRTKQuery(
    useFindAllProjectStepsQuery({
      projectId,
      pageNum: 0,
      pageSize: 10
    })
  );

  return (
    <QueryHandler {...projectStepsQuery}>
      {stepsData => {
        const fundraisingSteps = stepsData.data.filter(
          step => step.type === ProjectStepType.FUNDRAISING
        );
        const fundraisingStep = fundraisingSteps[0];

        if (!fundraisingStep) {
          return (
            <Card className='bg-muted/50 border border-dashed border-border/50'>
              <CardContent className='py-3 px-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0'>
                    <Info className='h-4 w-4 text-muted-foreground' />
                  </div>
                  <p className='text-sm font-medium text-muted-foreground'>
                    Этап сбора средств еще не начался
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        }

        return (
          <BuyLoanProjectModalTrigger
            projectId={projectId}
            fundraisingStepId={fundraisingStep.id}
            open={open}
            setOpen={setOpen}
          />
        );
      }}
    </QueryHandler>
  );
};

/**
 * Триггер модального окна с проверкой статистики
 */
const BuyLoanProjectModalTrigger: FC<{
  projectId: string;
  fundraisingStepId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
}> = ({ projectId, fundraisingStepId, open, setOpen }) => {
  const projectQuery = useWrappedRTKQuery(useFindProjectByIdQuery(projectId));
  const statisticsQuery = useWrappedRTKQuery(
    useGetInvestmentShareStatisticsQuery(fundraisingStepId)
  );

  return (
    <QueryHandler {...statisticsQuery}>
      {statistics => {
        const projectPrice = projectQuery.data?.investmentCharacteristics?.totalPrice ?? 0;
        const collectedAmount = statistics.reservedInvestmentSharesAmount;
        const isFullyFunded = collectedAmount >= projectPrice;

        // Показываем информацию если сбор завершен
        if (isFullyFunded) {
          return (
            <Card className='border-l-4 border-l-primary bg-gradient-to-r from-primary/5 to-accent/5'>
              <CardContent className='py-3 px-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0'>
                    <CheckCircle2 className='h-4 w-4 text-primary' />
                  </div>
                  <p className='text-sm font-medium text-foreground flex-1'>
                    Сбор средств завершен
                  </p>
                  <div className='flex items-center gap-1.5 text-xs flex-shrink-0'>
                    <TrendingUp className='h-3.5 w-3.5 text-primary' />
                    <span className='font-semibold text-foreground'>
                      {new Intl.NumberFormat('ru-RU', {
                        style: 'currency',
                        currency: 'RUB',
                        minimumFractionDigits: 0,
                        notation: 'compact',
                        compactDisplay: 'short'
                      }).format(collectedAmount)}
                    </span>
                  </div>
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
                <Wallet className='h-5 w-5 mr-2' />
                Участвовать в проекте
              </Button>
            </DialogTrigger>
            <DialogContent className='!max-w-5xl max-h-[90vh]'>
              <QueryHandler {...projectQuery}>
                {(projectData: ProjectViewResponse) => (
                  <BuyLoanProjectModalContent
                    projectId={projectId}
                    projectName={projectData.title}
                    projectPrice={projectData.investmentCharacteristics?.totalPrice ?? 0}
                    priceAfterSelling={
                      projectData.investmentCharacteristics?.priceAfterSelling ?? 0
                    }
                    fundraisingStepId={fundraisingStepId}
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

interface BuyLoanProjectModalContentProps {
  projectId: string;
  projectName: string;
  projectPrice: number;
  priceAfterSelling: number;
  fundraisingStepId: string;
  onClose: () => void;
}

/**
 * Presentation: отображение формы участия в долевом проекте
 */
const BuyLoanProjectModalContent: FC<BuyLoanProjectModalContentProps> = ({
  projectId,
  projectName,
  projectPrice,
  priceAfterSelling,
  fundraisingStepId,
  onClose
}) => {
  const navigate = useNavigate();
  const [participationType, setParticipationType] = useState<ParticipationType>(
    ParticipationType.INDIVIDUAL
  );
  const [amount, setAmount] = useState<number | undefined>(undefined);

  const [createShare, { isLoading: isCreating }] = useCreateInvestmentShareMutation();
  const { getButtonText, redirectIfNeeded } = useParticipationValidation();

  // Получаем статистику долей (сколько собрано)
  const statisticsQuery = useWrappedRTKQuery(
    useGetInvestmentShareStatisticsQuery(fundraisingStepId)
  );

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(value);
  };

  const handleParticipate = async () => {
    if (!amount || amount <= 0) {
      return;
    }

    // Проверка и редирект если нужно
    if (redirectIfNeeded(participationType)) {
      return;
    }

    try {
      await createShare({
        stepId: fundraisingStepId,
        amount: amount,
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

  const amountNumber = amount || 0;

  // Расчет показателей
  const sharePercentage = projectPrice > 0 ? (amountNumber / projectPrice) * 100 : 0;
  const expectedProfit =
    projectPrice > 0 ? (amountNumber / projectPrice) * (priceAfterSelling - projectPrice) : 0;
  const totalReturn = amountNumber + expectedProfit;

  return (
    <>
      <DialogHeader>
        <DialogTitle className='text-2xl font-bold text-foreground flex items-center gap-3'>
          <TrendingUp className='h-6 w-6 text-primary' />
          Участие в долевом проекте
        </DialogTitle>
        <DialogDescription className='text-base'>
          Выберите сумму участия и ознакомьтесь с необходимыми документами
        </DialogDescription>
      </DialogHeader>

      <QueryHandler {...statisticsQuery}>
        {statistics => {
          const collectedAmount = statistics.reservedInvestmentSharesAmount;
          const remainingAmount = projectPrice - collectedAmount;
          const collectedPercentage = projectPrice > 0 ? (collectedAmount / projectPrice) * 100 : 0;

          return (
            <>
              <ScrollArea className='max-h-[calc(90vh-200px)] pr-4'>
                {/* Прогресс сбора средств */}
                <div className='bg-muted/50 p-4 rounded-lg border border-border'>
                  <div className='flex justify-between items-center mb-2'>
                    <span className='text-sm font-medium text-foreground'>
                      Прогресс сбора средств
                    </span>
                    <span className='text-sm font-bold text-primary'>
                      {collectedPercentage.toFixed(1)}%
                    </span>
                  </div>
                  <div className='w-full bg-muted rounded-full h-3 overflow-hidden'>
                    <div
                      className='bg-primary h-full transition-all duration-500 rounded-full'
                      style={{ width: `${Math.min(collectedPercentage, 100)}%` }}
                    />
                  </div>
                  <div className='flex justify-between items-center mt-2 text-xs text-muted-foreground'>
                    <span>Собрано: {formatCurrency(collectedAmount)}</span>
                    <span>Осталось: {formatCurrency(remainingAmount)}</span>
                  </div>
                </div>

                <div className='grid lg:grid-cols-[1fr_1fr] gap-8 mt-6'>
                  {/* Левая колонка - Тип участника и сумма */}
                  <div className='space-y-6'>
                    <ParticipationTypeSelector
                      value={participationType}
                      onChange={setParticipationType}
                    />

                    {/* Поле ввода суммы участия */}
                    <div className='space-y-3'>
                      <Label
                        htmlFor='amount'
                        className='text-lg font-semibold text-foreground flex items-center gap-2'>
                        <DollarSign className='h-5 w-5 text-primary' />
                        Сумма участия
                      </Label>
                      <NumberInput
                        id='amount'
                        placeholder='Введите сумму (кратно 100 000 ₽)'
                        value={amount}
                        onChange={setAmount}
                        className='text-lg font-semibold'
                      />
                      {amountNumber > 0 && amountNumber % 100000 !== 0 && (
                        <p className='text-sm text-destructive font-medium'>
                          Сумма должна быть кратна 100 000 ₽
                        </p>
                      )}
                      {amountNumber > remainingAmount && (
                        <p className='text-sm text-destructive font-medium'>
                          Сумма не может превышать доступный остаток (
                          {formatCurrency(remainingAmount)})
                        </p>
                      )}
                    </div>

                    <DocumentTemplatesList
                      projectId={projectId}
                      participationType={participationType}
                      scrollHeight='h-[250px]'
                    />
                  </div>

                  {/* Правая колонка - Информация о доле */}
                  <div className='space-y-6'>
                    <ParticipationInfoCard
                      projectName={projectName}
                      participationType={participationType}
                      infoItems={
                        <>
                          {amountNumber > 0 && (
                            <div className='p-4 bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg border border-primary/20 space-y-3'>
                              <InfoItem
                                label='Ваша доля в проекте'
                                value={`${sharePercentage.toFixed(2)}%`}
                              />

                              <InfoItem
                                label='Ожидаемая прибыль'
                                value={formatCurrency(expectedProfit)}
                              />

                              <div className='h-px bg-border' />

                              <InfoItem
                                label='Доходность'
                                value={
                                  <>
                                    <Percent className='h-4 w-4 inline mr-1 text-primary' />
                                    {((expectedProfit / amountNumber) * 100).toFixed(1)}%
                                  </>
                                }
                              />

                              <div className='flex justify-between items-center pt-2 border-t-2 border-primary/30'>
                                <span className='text-sm font-semibold text-foreground'>
                                  Итого к возврату
                                </span>
                                <span className='text-2xl font-bold text-primary'>
                                  {formatCurrency(totalReturn)}
                                </span>
                              </div>
                            </div>
                          )}
                        </>
                      }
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
                  disabled={
                    isCreating ||
                    amountNumber <= 0 ||
                    amountNumber % 100000 !== 0 ||
                    amountNumber > remainingAmount
                  }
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
        }}
      </QueryHandler>
    </>
  );
};
