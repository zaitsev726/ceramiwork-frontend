import { classNames } from 'primereact/utils';

import { Button } from 'primereact/button';
import { Formik, Form } from 'formik';
import * as yup from 'yup';

import Input from 'components/common/Input';
import { AuthData } from './types';

export const AuthIndividualFinishStep = props => {
  const handleSubmit = (values: AuthData) => {
    props.next(values);
  };

  const validationSchema = yup.object({
    name: yup.string().required(),
    passportNumber: yup.string().required(),
    passportPlace: yup.string().required(),
    passportDate: yup.string().required(),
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
            name='name'
            value={formikProps.values.name}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.name
            })}
            label='ФИО'
            placeholder='Иванов Иван Иванович'
            onChange={e => {
              formikProps.setFieldValue('name', e.target.value);
            }}
          />
          <Input
            name='passportNumber'
            value={formikProps.values.passportNumber}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.passportNumber
            })}
            label='Серия и номер паспорта'
            placeholder='5400 345678'
            onChange={e => {
              formikProps.setFieldValue('passportNumber', e.target.value);
            }}
          />
          <Input
            name='passportPlace'
            value={formikProps.values.passportPlace}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.passportPlace
            })}
            label='Кем выдан'
            placeholder='УФМС РО'
            onChange={e => {
              formikProps.setFieldValue('passportPlace', e.target.value);
            }}
          />
          <Input
            name='passportDate'
            value={formikProps.values.passportDate}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.passportDate
            })}
            label='Когда выдан'
            placeholder='5400 345678'
            onChange={e => {
              formikProps.setFieldValue('passportDate', e.target.value);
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
