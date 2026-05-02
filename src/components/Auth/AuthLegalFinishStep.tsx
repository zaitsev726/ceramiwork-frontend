import { classNames } from 'primereact/utils';

import { Button } from 'primereact/button';
import { Formik, Form } from 'formik';
import * as yup from 'yup';

import Input from 'components/common/Input';
import { AuthData } from './types';

export const AuthLegalFinishStep = props => {
  const handleSubmit = (values: AuthData) => {
    props.next(values);
  };

  const validationSchema = yup.object({
    bankName: yup.string().required(),
    bankAccount: yup.string().required(),
    correspondentAccount: yup.string().required(),
    bik: yup.string().required(),
    referralLink: yup.string().required()
  });

  return (
    <Formik validationSchema={validationSchema} initialValues={props.data} onSubmit={handleSubmit}>
      {formikProps => (
        <Form className='p-d-flex p-jc-center p-mt-2 w-8 auth-form'>
          <div className='flex justify-content-center flex-wrap gap-2 auth-form-title'>
            <span>Оформление заказа</span>
          </div>
          <Input
            name='bankName'
            value={formikProps.values.bankName}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.bankName
            })}
            label='Наименование банка'
            placeholder='ПАО “Сбербанк”'
            onChange={e => {
              formikProps.setFieldValue('bankName', e.target.value);
            }}
          />
          <Input
            name='bankAccount'
            value={formikProps.values.bankAccount}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.bankAccount
            })}
            label='Расчетный счет'
            placeholder='540000000000'
            onChange={e => {
              formikProps.setFieldValue('bankAccount', e.target.value);
            }}
          />
          <Input
            name='correspondentAccount'
            value={formikProps.values.correspondentAccount}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.correspondentAccount
            })}
            label='Корреспондентский счет'
            placeholder='540000000000'
            onChange={e => {
              formikProps.setFieldValue('correspondentAccount', e.target.value);
            }}
          />
          <Input
            name='bik'
            value={formikProps.values.bik}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.bik
            })}
            label='БИК банка'
            placeholder='540000000000'
            onChange={e => {
              formikProps.setFieldValue('bik', e.target.value);
            }}
          />
          <Input
            name='referralLink'
            value={formikProps.values.referralLink}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.referralLink
            })}
            label='Реферальная ссылка'
            placeholder='Ссылка'
            onChange={e => {
              formikProps.setFieldValue('referralLink', e.target.value);
            }}
          />
          <div className='flex justify-content-between flex-wrap align-items-stretch flex-wrap auth-form-control-buttons'>
            <Button
              className='auth-form-control-buttons--prev flex align-items-center justify-content-center'
              label='Назад'
            />
            <Button
              className='auth-form-control-buttons--next flex align-items-center justify-content-center'
              label='Готово'
            />
          </div>
        </Form>
      )}
    </Formik>
  );
};
