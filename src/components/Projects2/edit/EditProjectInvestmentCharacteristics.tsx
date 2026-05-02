import React, { FC } from 'react';
import { QueryHandler } from '@/components/common/DataQuery';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { CardContent, CardFooter } from '@/components/ui/card';
import { ProjectInvestmentCharacteristicsResponse } from '@/clients/projects/investment/characteristic/dto/response/ProjectInvestmentCharacteristicsResponse';
import {
  useGetInvestmentCharacteristicsQuery,
  useUpsertInvestmentCharacteristicsMutation
} from '@/clients/projects/investment/characteristic/projectInvestmentCharacteristicsApi';
import { NumberInput } from '@/components/ui/custom/MonetaryInput';
import { ActionButton } from '@/components/ui/custom/ActionButton';
import { useActionWithToast } from '@/hooks/useActionWithToast';
import { Save } from 'lucide-react';

export const EditProjectInvestmentCharacteristics: FC<{ projectId: string }> = ({ projectId }) => {
  const specsQuery = useGetInvestmentCharacteristicsQuery(projectId);

  return (
    <QueryHandler
      {...specsQuery}
      errorComponentByStatus={[
        [404, () => <EditProjectInvestmentCharacteristicsForm projectId={projectId} />]
      ]}>
      {specs => <EditProjectInvestmentCharacteristicsForm projectId={projectId} specs={specs} />}
    </QueryHandler>
  );
};

type FormValues = {
  totalPrice: number;
  priceAfterSelling: number;
  investmentPeriod?: string;
  monthlyIncome?: number;
  annualProfit?: string;
};

const schema = yup.object<FormValues>().shape({
  priceAfterSelling: yup
    .number()
    .required('Поле обязательно для заполнения')
    .min(0, 'Значение должно быть положительным'),
  totalPrice: yup
    .number()
    .typeError('Введите числовое значение')
    .required('Поле обязательно для заполнения')
    .min(100000, 'Минимальная сумма инвестиции: 100 000 ₽')
    .test(
      'is-divisible-by-100000',
      'Сумма должна быть кратна 100 000 ₽',
      value => value === undefined || value === null || value % 100000 === 0
    ),
  investmentPeriod: yup.string().required('Поле обязательно для заполнения'),
  monthlyIncome: yup
    .number()
    .nullable()
    .typeError('Значение должно быть числом')
    .transform((value?: number | string) => (!value || isNaN(value) ? null : value))
    .min(0, 'Значение должно быть положительным'),
  annualProfit: yup.string().required('Поле обязательно для заполнения')
});

const EditProjectInvestmentCharacteristicsForm: FC<{
  specs?: ProjectInvestmentCharacteristicsResponse;
  projectId: string;
}> = ({ specs, projectId }) => {
  const form = useForm<FormValues>({
    resolver: yupResolver(schema as unknown),
    defaultValues: {
      priceAfterSelling: specs?.priceAfterSelling,
      totalPrice: specs?.totalPrice,
      investmentPeriod: specs?.investmentPeriod,
      monthlyIncome: specs?.monthlyIncome,
      annualProfit: specs?.annualProfit
    }
  });

  const [upsert, upsertState] = useUpsertInvestmentCharacteristicsMutation();

  // Используем хук для обработки мутации с уведомлениями
  const saveAction = useActionWithToast(upsert, upsertState, {
    successMessage: 'Инвестиционные характеристики успешно сохранены',
    errorMessage: 'Не удалось сохранить инвестиционные характеристики',
    onSuccess: () => {
      // Сбрасываем состояние формы с новыми значениями после успешного сохранения
      form.reset(form.getValues(), {
        keepValues: true,
        keepDirty: false,
        keepTouched: false
      });
    }
  });

  const onSubmit = async (data: FormValues) => {
    await saveAction.execute({ projectId, body: data });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className='space-y-6 pt-6'>
          <FormField
            control={form.control}
            name='totalPrice'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Цена проекта</FormLabel>
                <FormControl>
                  <NumberInput placeholder='Введите значение в рублях' {...field} />
                </FormControl>
                <FormDescription>Укажите значение в рублях, которое нужно собрать</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='investmentPeriod'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Срок реализации проекта</FormLabel>
                <FormControl>
                  <Input placeholder='От двух до 7 месяцев' {...field} />
                </FormControl>
                <FormDescription>Примерный срок заема денежных средств</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='priceAfterSelling'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Цена проекта после продажи</FormLabel>
                <FormControl>
                  <NumberInput placeholder='Введите значение в рублях' {...field} />
                </FormControl>
                <FormDescription>
                  Укажите ожидаемую стоимость проекта в рублях после завершения
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='annualProfit'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Средняя годовая доходность (%)</FormLabel>
                <FormControl>
                  <Input placeholder='От двух до 50 %' {...field} />
                </FormControl>
                <FormDescription>Ожидаемая доходность инвестиции.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='monthlyIncome'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ежемесячная доходность</FormLabel>
                <FormControl>
                  <NumberInput placeholder='Введите значение в рублях' {...field} />
                </FormControl>
                <FormDescription>
                  <b>Заполняется только для проектов, обладающих ежемесячной доходностью</b>
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
        <CardFooter className='flex justify-end gap-4'>
          <ActionButton
            type='submit'
            disabled={!form.formState.isValid || !form.formState.isDirty}
            isLoading={saveAction.isLoading}
            loadingText='Сохранение...'
            icon={<Save className='h-4 w-4' />}
            className='shadow-lg hover:shadow-xl'>
            Сохранить
          </ActionButton>
        </CardFooter>
      </form>
    </Form>
  );
};
