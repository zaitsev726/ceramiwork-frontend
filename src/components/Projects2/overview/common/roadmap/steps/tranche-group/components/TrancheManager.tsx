import { FC, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronDown, ChevronUp, Loader2, Plus } from 'lucide-react';
import {
  TrancheResponse,
  useCreateTrancheMutation,
  useDeleteTrancheMutation,
  usePatchTrancheMutation
} from '@/clients/projects/steps';
import { TrancheCard } from '../../../shared/TrancheCard';
import { NumberInput } from '@/components/ui/custom/MonetaryInput';
import { ActTemplateUploader } from './ActTemplateUploader';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface TrancheManagerProps {
  trancheGroupId: string;
  projectId: string;
  tranches: TrancheResponse[];
}

interface TrancheFormData {
  title: string;
  amount: number;
}

/**
 * Компонент для управления траншами в группе
 */
export const TrancheManager: FC<TrancheManagerProps> = ({
  trancheGroupId,
  projectId,
  tranches
}) => {
  const [createTranche, { isLoading: isCreating }] = useCreateTrancheMutation();
  const [patchTranche, { isLoading: isPatching }] = usePatchTrancheMutation();
  const [deleteTranche, { isLoading: isDeleting }] = useDeleteTrancheMutation();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedTrancheId, setExpandedTrancheId] = useState<string | null>(null);

  const {
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    control
  } = useForm<TrancheFormData>({
    mode: 'onBlur',
    defaultValues: {
      title: '',
      amount: 0
    }
  });

  const onSubmit = async (data: TrancheFormData) => {
    try {
      if (editingId) {
        await patchTranche({
          trancheId: editingId,
          request: {
            title: data.title,
            amount: data.amount
          }
        }).unwrap();
      } else {
        await createTranche({
          stepId: trancheGroupId,
          request: {
            title: data.title,
            amount: data.amount
          }
        }).unwrap();
      }

      reset();
      setIsFormOpen(false);
      setEditingId(null);
    } catch (error) {
      console.error('Ошибка при сохранении транша:', error);
    }
  };

  const handleEdit = (tranche: TrancheResponse) => {
    setEditingId(tranche.id);
    setValue('title', tranche.title);
    setValue('amount', tranche.amount);
    setIsFormOpen(true);
  };

  const handleDelete = async (trancheId: string) => {
    if (!confirm('Удалить транш?')) return;

    try {
      await deleteTranche(trancheId).unwrap();
    } catch (error) {
      console.error('Ошибка при удалении транша:', error);
    }
  };

  const handleCancel = () => {
    reset();
    setIsFormOpen(false);
    setEditingId(null);
  };

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <h3 className='text-lg font-semibold text-foreground'>Транши</h3>
        {!isFormOpen && (
          <Button onClick={() => setIsFormOpen(true)} variant='outline' size='sm' className='gap-2'>
            <Plus className='h-4 w-4' />
            Добавить транш
          </Button>
        )}
      </div>

      {isFormOpen && (
        <Card className='border-primary shadow-md'>
          <CardHeader className='bg-primary/10'>
            <CardTitle className='text-lg font-semibold text-foreground'>
              {editingId ? 'Редактировать транш' : 'Новый транш'}
            </CardTitle>
          </CardHeader>
          <CardContent className='pt-6'>
            <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='tranche-title' className='text-foreground font-medium'>
                  Название транша *
                </Label>
                <Controller
                  name='title'
                  control={control}
                  rules={{
                    required: 'Название обязательно',
                    minLength: { value: 3, message: 'Минимум 3 символа' }
                  }}
                  render={({ field }) => (
                    <Input
                      id='tranche-title'
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder='Введите название этапа'
                      className={errors.title ? 'border-destructive' : ''}
                    />
                  )}
                />
                {errors.title && <p className='text-sm text-destructive'>{errors.title.message}</p>}
              </div>

              <div className='space-y-2'>
                <Label htmlFor='tranche-amount' className='text-foreground font-medium'>
                  Сумма транша (₽) *
                </Label>
                <Controller
                  name='amount'
                  control={control}
                  rules={{
                    required: 'Сумма обязательна',
                    min: { value: 1, message: 'Сумма должна быть больше 0' }
                  }}
                  render={({ field }) => (
                    <NumberInput
                      id='tranche-amount'
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      placeholder='0'
                      className={errors.amount ? 'border-destructive' : ''}
                    />
                  )}
                />
                {errors.amount && (
                  <p className='text-sm text-destructive'>{errors.amount.message}</p>
                )}
              </div>

              <div className='flex gap-3 pt-2'>
                <Button
                  type='submit'
                  disabled={isCreating || isPatching}
                  className='flex-1 bg-primary text-primary-foreground'>
                  {isCreating || isPatching ? (
                    <>
                      <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                      Сохранение...
                    </>
                  ) : (
                    <>{editingId ? 'Сохранить изменения' : 'Создать транш'}</>
                  )}
                </Button>
                <Button
                  type='button'
                  variant='outline'
                  onClick={handleCancel}
                  disabled={isCreating || isPatching}>
                  Отмена
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {tranches.length === 0 ? (
        <Card className='bg-muted/50'>
          <CardContent className='py-8'>
            <p className='text-center text-muted-foreground'>Транши еще не добавлены</p>
          </CardContent>
        </Card>
      ) : (
        <div className='space-y-4'>
          {tranches.map((tranche, index) => (
            <Collapsible
              key={tranche.id}
              open={expandedTrancheId === tranche.id}
              onOpenChange={isOpen => setExpandedTrancheId(isOpen ? tranche.id : null)}>
              <div className='space-y-3'>
                <TrancheCard
                  tranche={tranche}
                  mode='edit'
                  orderNumber={index + 1}
                  onEdit={() => handleEdit(tranche)}
                  onDelete={() => handleDelete(tranche.id)}
                />

                <CollapsibleTrigger asChild>
                  <Button
                    variant='outline'
                    size='sm'
                    className='w-full gap-2 border-dashed hover:border-solid hover:bg-accent/10 transition-all duration-300'>
                    {expandedTrancheId === tranche.id ? (
                      <>
                        <ChevronUp className='h-4 w-4' />
                        Скрыть шаблоны актов приема-передачи
                      </>
                    ) : (
                      <>
                        <ChevronDown className='h-4 w-4' />
                        Показать шаблоны актов приема-передачи
                      </>
                    )}
                  </Button>
                </CollapsibleTrigger>

                <CollapsibleContent className='space-y-3'>
                  <div className='pl-6 pt-3 border-l-2 border-accent/30'>
                    <ActTemplateUploader
                      stepId={trancheGroupId}
                      projectId={projectId}
                      trancheId={tranche.id}
                      trancheName={tranche.title}
                    />
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ))}
        </div>
      )}
    </div>
  );
};
