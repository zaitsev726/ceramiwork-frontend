import { FC, useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Edit, Loader2, Plus } from 'lucide-react';
import {
  FundraisingStepResponse,
  LandPlotStepResponse,
  ProjectStepResponse,
  ProjectStepType,
  useCreateProjectStepMutation,
  useFindAllProjectStepsQuery,
  usePatchFundraisingStepMutation,
  usePatchLandPlotStepMutation,
  usePatchTrancheGroupStepMutation
} from '@/clients/projects/steps';
import { PROJECT_TYPES, STEP_TYPE_META } from '../../../core/constants';
import { NumberInput } from '@/components/ui/custom/MonetaryInput';

interface StepCreatorProps {
  projectId: string;
  projectType: 'FUNDRAISING' | 'TRANCHE_GROUP' | 'LAND_PLOT';
  stepToEdit?: ProjectStepResponse;
  onSuccess?: () => void;
  allowTypeSelection?: boolean;
}

interface StepFormData {
  title: string;
  amount?: number;
  stepType?: 'TRANCHE_GROUP' | 'LAND_PLOT';
}

const FUNDRAISING_STEP_TITLE = 'Сбор средств';

/**
 * Компонент для создания/редактирования этапов проекта
 */
export const StepCreator: FC<StepCreatorProps> = ({
  projectId,
  projectType,
  stepToEdit,
  onSuccess,
  allowTypeSelection = false
}) => {
  const [createStep, { isLoading: isCreating }] = useCreateProjectStepMutation();
  const [patchFundraisingStep, { isLoading: isPatchingFundraising }] =
    usePatchFundraisingStepMutation();
  const [patchTrancheGroupStep, { isLoading: isPatchingTrancheGroup }] =
    usePatchTrancheGroupStepMutation();
  const [patchLandPlotStep, { isLoading: isPatchingLandPlot }] = usePatchLandPlotStepMutation();
  const [isOpen, setIsOpen] = useState(!!stepToEdit);

  const isLoading =
    isCreating || isPatchingFundraising || isPatchingTrancheGroup || isPatchingLandPlot;
  const isEditMode = !!stepToEdit;

  useEffect(() => {
    setIsOpen(!!stepToEdit);
  }, [stepToEdit]);

  const { data: stepsData } = useFindAllProjectStepsQuery({
    projectId,
    pageNum: 0,
    pageSize: 100
  });

  const existingStepsCount = stepsData?.data?.length || 0;
  const canCreateStep = projectType === PROJECT_TYPES.TRANCHE_GROUP || existingStepsCount === 0;

  const {
    handleSubmit,
    formState: { errors },
    reset,
    control,
    setValue,
    watch
  } = useForm<StepFormData>({
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      title: stepToEdit?.title || '',
      amount: undefined,
      stepType: 'TRANCHE_GROUP'
    }
  });

  const selectedStepType = watch('stepType');

  useEffect(() => {
    if (stepToEdit) {
      setValue('title', stepToEdit.title);

      if (
        projectType === PROJECT_TYPES.FUNDRAISING &&
        stepToEdit.type === ProjectStepType.FUNDRAISING
      ) {
        const fundraisingStep = stepToEdit as unknown as FundraisingStepResponse;
        setValue('amount', fundraisingStep.amount);
      }

      if (
        projectType === PROJECT_TYPES.LAND_PLOT &&
        stepToEdit.type === ProjectStepType.LAND_PLOT
      ) {
        const landPlotStep = stepToEdit as unknown as LandPlotStepResponse;
        setValue('amount', landPlotStep.amount);
      }
    }
  }, [stepToEdit, projectType, setValue]);

  const onSubmit = async (data: StepFormData) => {
    try {
      if (isEditMode && stepToEdit) {
        if (projectType === PROJECT_TYPES.FUNDRAISING) {
          await patchFundraisingStep({
            stepId: stepToEdit.id,
            request: {
              title: FUNDRAISING_STEP_TITLE,
              amount: data.amount
            }
          }).unwrap();
        } else if (projectType === PROJECT_TYPES.LAND_PLOT) {
          await patchLandPlotStep({
            stepId: stepToEdit.id,
            request: {
              title: data.title,
              amount: data.amount
            }
          }).unwrap();
        } else {
          await patchTrancheGroupStep({
            stepId: stepToEdit.id,
            request: {
              title: data.title
            }
          }).unwrap();
        }
      } else {
        let payload: any;
        let title: string;

        if (projectType === PROJECT_TYPES.FUNDRAISING) {
          payload = {
            type: ProjectStepType.FUNDRAISING,
            amount: data.amount!
          };
          title = FUNDRAISING_STEP_TITLE;
        } else if (allowTypeSelection && data.stepType === 'LAND_PLOT') {
          payload = {
            type: ProjectStepType.LAND_PLOT,
            amount: data.amount!
          };
          title = data.title;
        } else if (projectType === PROJECT_TYPES.LAND_PLOT) {
          payload = {
            type: ProjectStepType.LAND_PLOT,
            amount: data.amount!
          };
          title = data.title;
        } else {
          payload = {
            type: ProjectStepType.TRANCHE_GROUP
          };
          title = data.title;
        }

        await createStep({
          projectId,
          request: {
            title,
            payload
          }
        }).unwrap();
      }

      reset();
      setIsOpen(false);
      onSuccess?.();
    } catch (error) {
      console.error('Ошибка при создании/обновлении этапа:', error);
    }
  };

  if (!isOpen && !isEditMode) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        disabled={!canCreateStep}
        className='w-full bg-primary text-primary-foreground hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed'
        size='lg'>
        <Plus className='h-5 w-5 mr-2' />
        {projectType === PROJECT_TYPES.FUNDRAISING
          ? existingStepsCount > 0
            ? 'Этап сбора средств уже создан'
            : 'Добавить этап сбора средств'
          : projectType === PROJECT_TYPES.LAND_PLOT
            ? 'Добавить этап покупки земли'
            : allowTypeSelection
              ? 'Добавить этап'
              : 'Добавить группу траншей'}
      </Button>
    );
  }

  if (!isOpen && isEditMode) {
    return null;
  }

  return (
    <Card className='shadow-lg border-primary'>
      <CardHeader className='bg-gradient-to-r from-primary/10 to-accent/10'>
        <CardTitle className='text-xl font-semibold text-foreground'>
          {isEditMode ? (
            <>
              <Edit className='h-5 w-5 inline mr-2' />
              {projectType === PROJECT_TYPES.FUNDRAISING
                ? 'Редактирование этапа сбора средств'
                : projectType === PROJECT_TYPES.LAND_PLOT
                  ? 'Редактирование этапа покупки земли'
                  : 'Редактирование группы траншей'}
            </>
          ) : (
            <>
              {projectType === PROJECT_TYPES.FUNDRAISING
                ? 'Новый этап сбора средств'
                : allowTypeSelection
                  ? 'Новый этап'
                  : projectType === PROJECT_TYPES.LAND_PLOT
                    ? 'Новый этап покупки земли'
                    : 'Новая группа траншей'}
            </>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6'>
        <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
          {allowTypeSelection && !isEditMode && (
            <div className='space-y-3'>
              <Label className='text-foreground font-medium'>Тип этапа *</Label>
              <Controller
                name='stepType'
                control={control}
                render={({ field }) => (
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                    className='flex flex-col space-y-2'>
                    <div className='flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/10 transition-colors'>
                      <RadioGroupItem value='TRANCHE_GROUP' id='type-tranche' />
                      <Label htmlFor='type-tranche' className='flex-1 cursor-pointer'>
                        <div className='flex items-center gap-2'>
                          <span className='text-xl'>{STEP_TYPE_META.TRANCHE_GROUP.icon}</span>
                          <div>
                            <div className='font-medium'>{STEP_TYPE_META.TRANCHE_GROUP.label}</div>
                            <div className='text-xs text-muted-foreground'>
                              {STEP_TYPE_META.TRANCHE_GROUP.description}
                            </div>
                          </div>
                        </div>
                      </Label>
                    </div>
                    <div className='flex items-center space-x-3 p-3 border border-border rounded-md hover:bg-accent/10 transition-colors'>
                      <RadioGroupItem value='LAND_PLOT' id='type-landplot' />
                      <Label htmlFor='type-landplot' className='flex-1 cursor-pointer'>
                        <div className='flex items-center gap-2'>
                          <span className='text-xl'>{STEP_TYPE_META.LAND_PLOT.icon}</span>
                          <div>
                            <div className='font-medium'>{STEP_TYPE_META.LAND_PLOT.label}</div>
                            <div className='text-xs text-muted-foreground'>
                              {STEP_TYPE_META.LAND_PLOT.description}
                            </div>
                          </div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                )}
              />
            </div>
          )}

          {(projectType === PROJECT_TYPES.TRANCHE_GROUP ||
            projectType === PROJECT_TYPES.LAND_PLOT ||
            (allowTypeSelection && selectedStepType === 'LAND_PLOT')) && (
            <div className='space-y-2'>
              <Label htmlFor='title' className='text-foreground font-medium'>
                {projectType === PROJECT_TYPES.LAND_PLOT || selectedStepType === 'LAND_PLOT'
                  ? 'Название участка *'
                  : 'Название этапа *'}
              </Label>
              <Controller
                name='title'
                control={control}
                rules={{
                  required:
                    projectType === PROJECT_TYPES.TRANCHE_GROUP ||
                    projectType === PROJECT_TYPES.LAND_PLOT ||
                    selectedStepType === 'LAND_PLOT'
                      ? 'Название обязательно'
                      : false,
                  minLength: { value: 3, message: 'Минимум 3 символа' }
                }}
                render={({ field }) => (
                  <Input
                    id='title'
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    placeholder={
                      projectType === PROJECT_TYPES.LAND_PLOT || selectedStepType === 'LAND_PLOT'
                        ? 'Например: Участок 12А'
                        : 'Введите название этапа'
                    }
                    className={errors.title ? 'border-destructive' : ''}
                  />
                )}
              />

              {errors.title && <p className='text-sm text-destructive'>{errors.title.message}</p>}
            </div>
          )}

          {projectType === PROJECT_TYPES.FUNDRAISING && (
            <div className='p-3 bg-accent/10 border border-accent/30 rounded-md'>
              <p className='text-sm text-foreground'>
                <strong>Название этапа:</strong> {FUNDRAISING_STEP_TITLE}
              </p>
              <p className='text-xs text-muted-foreground mt-1'>
                Для долевого проекта создается единственный этап сбора средств с фиксированным
                названием
              </p>
            </div>
          )}

          {projectType === PROJECT_TYPES.FUNDRAISING && (
            <div className='space-y-2'>
              <Label htmlFor='amount' className='text-foreground font-medium'>
                Сумма сбора средств (₽) *
              </Label>
              <p className='text-xs text-muted-foreground'>Сумма должна быть кратна 100 000 ₽</p>
              <Controller
                name='amount'
                control={control}
                rules={{
                  required: 'Сумма обязательна',
                  min: { value: 1, message: 'Сумма должна быть больше 0' },
                  validate: value => {
                    if (!value) return true;
                    if (value % 100000 !== 0) {
                      return 'Сумма должна быть кратна 100 000 ₽';
                    }
                    return true;
                  }
                }}
                render={({ field }) => (
                  <NumberInput
                    id='amount'
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    placeholder='100 000'
                    className={errors.amount ? 'border-destructive' : ''}
                  />
                )}
              />
              {errors.amount && <p className='text-sm text-destructive'>{errors.amount.message}</p>}
            </div>
          )}

          {(projectType === PROJECT_TYPES.LAND_PLOT ||
            (allowTypeSelection && selectedStepType === 'LAND_PLOT')) && (
            <div className='space-y-2'>
              <Label htmlFor='amount-landplot' className='text-foreground font-medium'>
                Стоимость земельного участка (₽) *
              </Label>
              <p className='text-xs text-muted-foreground'>
                Укажите полную стоимость покупки земли
              </p>
              <Controller
                name='amount'
                control={control}
                rules={{
                  required: 'Стоимость обязательна',
                  min: { value: 1, message: 'Стоимость должна быть больше 0' }
                }}
                render={({ field }) => (
                  <NumberInput
                    id='amount-landplot'
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    placeholder='12 500 000'
                    className={errors.amount ? 'border-destructive' : ''}
                  />
                )}
              />
              {errors.amount && <p className='text-sm text-destructive'>{errors.amount.message}</p>}
            </div>
          )}

          <div className='flex gap-3 pt-2'>
            <Button
              type='submit'
              disabled={isLoading}
              className='flex-1 bg-primary text-primary-foreground'>
              {isLoading ? (
                <>
                  <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                  {isEditMode ? 'Сохранение...' : 'Создание...'}
                </>
              ) : (
                <>
                  {isEditMode ? (
                    <>
                      <Edit className='h-4 w-4 mr-2' />
                      Сохранить изменения
                    </>
                  ) : (
                    <>
                      <Plus className='h-4 w-4 mr-2' />
                      Создать этап
                    </>
                  )}
                </>
              )}
            </Button>
            <Button
              type='button'
              variant='outline'
              onClick={() => {
                reset();
                setIsOpen(false);
                onSuccess?.();
              }}
              disabled={isLoading}>
              Отмена
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
