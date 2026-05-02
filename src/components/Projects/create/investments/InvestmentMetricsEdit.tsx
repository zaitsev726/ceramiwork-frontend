import React, { FC } from 'react';
import {Input, FormRow, FormGroup, ErrorMessage, Label} from './styles';
import { IInvestmentCharacteristics } from 'store/projects/investmentscharacteristics/types';
import { useForm, Resolver } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {QueryHandler} from "../../../common/DataQuery";
import * as yup from 'yup';
import { useAppDispatch } from 'store';
import { patchProject } from 'store/projects/root/actions';
import { EditableForm } from 'components/common/Form/EditableForm';
import { useEditableForm } from "../../../common/Form/useEditableForm";
import {
  useGetInvestmentCharacteristicsQuery,
  upsertInvestmentCharacteristics,
  useUpsertInvestmentCharacteristicsMutation
} from "../../../../store/projects/investmentscharacteristics/api";


const schema = yup.object().shape({
  priceAfterSelling: yup.number().required('Поле обязательно для заполнения').min(0, 'Значение должно быть положительным'),
  totalPrice: yup.number().required('Поле обязательно для заполнения')
      .min(0, 'Значение должно быть положительным')
      .test(
          'is-divisible-by-100000',
          'Значение должно быть кратно 100 000',
          value => value === undefined || value === null || value % 100000 === 0
      ),
  investmentPeriod: yup.string().required('Поле обязательно для заполнения'),
  monthlyIncome: yup.number().nullable().typeError('Значение должно быть числом').transform((value) =>
      (isNaN(value) || value === null || value === '') ? null : value
  ).min(0, 'Значение должно быть положительным'),
  annualProfit: yup.string().required('Поле обязательно для заполнения'),
});

export const InvestmentMetricsEdit: FC<{
  projectId: string;
}> = ({ projectId }) => {
  const query = useGetInvestmentCharacteristicsQuery(projectId);

  // Проверяем, является ли ошибка 404 (данные отсутствуют)
  const is404Error = query.error && 'status' in query.error && query.error.status === 404;

  // Если ошибка 404, отображаем форму создания с пустыми данными
  if (is404Error) {
    const emptyData: IInvestmentCharacteristics = {
      priceAfterSelling: 0,
      totalPrice: 0,
      investmentPeriod: '',
      monthlyIncome: null,
      annualProfit: '',
    };

    return <InvestmentMetricsEditContent
        investmentCharacteristics={emptyData}
        projectId={projectId}
        isNew={true}
    />;
  }

  // В остальных случаях используем QueryHandler
  return (
      <QueryHandler
          error={query.error}
          isLoading={query.isLoading}
          data={query.data}
          onRetry={query.refetch}
          errorComponent={<div>Не удалось загрузить инвестиционные показатели проекта</div>}
      >
        {(investmentCharacteristics) => (
            <InvestmentMetricsEditContent
                investmentCharacteristics={investmentCharacteristics}
                projectId={projectId}
                isNew={false}
            />
        )}
      </QueryHandler>
  );
}

export const InvestmentMetricsEditContent: FC<{
  investmentCharacteristics: IInvestmentCharacteristics;
  projectId: string;
  isNew?: boolean;
}> = ({ investmentCharacteristics, projectId, isNew = false }) => {
  const [upsertInvestmentCharacteristics] = useUpsertInvestmentCharacteristicsMutation()
  const initialValues = {
    priceAfterSelling: investmentCharacteristics.priceAfterSelling,
    totalPrice: investmentCharacteristics.totalPrice,
    investmentPeriod: investmentCharacteristics.investmentPeriod,
    monthlyIncome: investmentCharacteristics.monthlyIncome,
    annualProfit: investmentCharacteristics.annualProfit,
  } as IInvestmentCharacteristics;

  const { register, handleSubmit, formState: { errors }, reset } = useForm<IInvestmentCharacteristics>({
    defaultValues: initialValues,
    resolver: yupResolver(schema),
  });

  const saveInvestmentMetrics = async (formData: IInvestmentCharacteristics): Promise<unknown> => {
    // Предполагается, что у вас есть метод upsertInvestmentCharacteristics в API
    const result = await upsertInvestmentCharacteristics({
      projectId: projectId,
      request: formData
    }).unwrap();

    return result;
  };

  const {
    isEditing,
    isSaving,
    handleEdit,
    handleCancel,
    handleSave
  } = useEditableForm(initialValues, saveInvestmentMetrics, { isNew });

  const onSubmit = async (data: IInvestmentCharacteristics) => {
    await handleSave(data);
  };

  return (
      <EditableForm
          title="Инвестиционные показатели"
          isEditing={isEditing}
          isSaving={isSaving}
          onEdit={handleEdit}
          onCancel={() => {
            reset();
            handleCancel();
          }}
          onSave={handleSubmit(onSubmit)}
          isNew={isNew}
          editButtonDisabled={false}
      >
        <FormRow>
          <FormGroup>
            <Label htmlFor="average-return">Средняя годовая доходность (%)</Label>
            <Input
                type="string"
                id="average-return"
                {...register('annualProfit')}
                disabled={!isEditing}
                placeholder="Например: 12.5%"
            />
            {errors.annualProfit && <ErrorMessage>{errors.annualProfit.message}</ErrorMessage>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="total-value">Общая стоимость проекта (₽)</Label>
            <Input
                type="number"
                id="total-value"
                {...register('totalPrice')}
                disabled={!isEditing}
                placeholder="Например: 8200000"
            />
            {errors.totalPrice && <ErrorMessage>{errors.totalPrice.message}</ErrorMessage>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="min-investment">Стоимость проекта после сдачи (₽)</Label>
            <Input
                type="number"
                id="min-investment"
                {...register('priceAfterSelling')}
                disabled={!isEditing}
                placeholder="Например: 5000"
            />
            {errors.priceAfterSelling && <ErrorMessage>{errors.priceAfterSelling.message}</ErrorMessage>}
          </FormGroup>
        </FormRow>

        <FormRow>
          <FormGroup>
            <Label htmlFor="min-return">Период инвестирования</Label>
            <Input
                type="string"
                id="min-return"
                {...register('investmentPeriod')}
                disabled={!isEditing}
                placeholder="Например: от 3 до 6 месяцев"
            />
            {errors.investmentPeriod && <ErrorMessage>{errors.investmentPeriod.message}</ErrorMessage>}
          </FormGroup>

          <FormGroup>
            <Label htmlFor="monthly-income">Ежемесячный доход (₽)</Label>
            <Input
                type="number"
                id="monthly-income"
                {...register('monthlyIncome')}
                disabled={!isEditing}
                placeholder="Необязательное поле"
            />
            {errors.monthlyIncome && <ErrorMessage>{errors.monthlyIncome.message}</ErrorMessage>}
          </FormGroup>
        </FormRow>
      </EditableForm>
  );
};