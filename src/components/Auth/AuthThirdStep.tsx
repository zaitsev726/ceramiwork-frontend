import { classNames } from 'primereact/utils';

import { Button } from 'primereact/button';
import { Formik, Form } from 'formik';
import * as yup from 'yup';

import Input from 'components/common/Input';
import { AuthData } from './types';

export const AuthThirdStep = props => {
  const handleSubmit = (values: AuthData) => {
    props.next(values);
  };

  const validationSchema = yup.object({
    organizationName: yup.string().required(),
    ogrn: yup.string().required(),
    inn: yup.string().required(),
    kpp: yup.string().required()
  });

  return (
    <Formik validationSchema={validationSchema} initialValues={props.data} onSubmit={handleSubmit}>
      {formikProps => (
        <Form className='p-d-flex p-jc-center p-mt-2 w-8 auth-form'>
          <div className='flex justify-content-center flex-wrap gap-2 auth-form-title'>
            <span>Оформление заказа</span>
          </div>
          <div className='flex justify-content-center flex-wrap align-items-stretch flex-wrap auth-form-description'>
            <span>Введите реквизиты организации</span>
          </div>
          <Input
            name='organizationName'
            value={formikProps.values.organizationName}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.organizationName
            })}
            label='Наименование'
            placeholder="ООО 'Звезда'"
            onChange={e => {
              formikProps.setFieldValue('organizationName', e.target.value);
            }}
          />
          <Input
            name='ogrn'
            value={formikProps.values.ogrn}
            classNameLabel='auth-form-label'
            classNameInput={classNames('auth-form-input', {
              'auth-form-input-error': formikProps.errors.ogrn
            })}
            label='ОГРН'
            placeholder='540'
            onChange={e => {
              formikProps.setFieldValue('ogrn', e.target.value);
            }}
          />
          <div className='flex justify-content-between flex-wrap align-items-stretch flex-wrap'>
            <Input
              name='inn'
              value={formikProps.values.inn}
              classNameLabel='auth-form-label'
              classNameInput={classNames('auth-form-input', {
                'auth-form-input-error': formikProps.errors.inn
              })}
              label='ИНН'
              placeholder='540000000'
              onChange={e => {
                formikProps.setFieldValue('inn', e.target.value);
              }}
            />
            <Input
              name='kpp'
              value={formikProps.values.kpp}
              classNameLabel='auth-form-label'
              classNameInput={classNames('auth-form-input', {
                'auth-form-input-error': formikProps.errors.kpp
              })}
              label='КПП'
              placeholder='540000000'
              onChange={e => {
                formikProps.setFieldValue('kpp', e.target.value);
              }}
            />
          </div>
          <div className='flex justify-content-between flex-wrap align-items-stretch flex-wrap auth-form-control-buttons'>
            <Button
              className='auth-form-control-buttons--prev flex align-items-center justify-content-center'
              label='Назад'
            />
            <Button
              className='auth-form-control-buttons--next flex align-items-center justify-content-center'
              label='Далее'
            />
          </div>
        </Form>
      )}
    </Formik>
  );
};
