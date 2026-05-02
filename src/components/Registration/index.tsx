import React, { FC, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormProvider, useForm, useWatch } from 'react-hook-form';

import { routesPath } from 'routes';

import { useAppSelector } from 'store';
import { registration } from 'store/auth/actions';
import { useAppDispatch } from 'store';

import { validations } from 'helpers/validations';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Checkbox } from '@/components/ui/checkbox';
import InputMask from 'react-input-mask';
import { PasswordInput } from '@/components/ui/custom/PasswordInput';

type RegistrationFormValues = {
  phoneNumber: string;
  email: string;
  password: string;
  confirmPassword: string;
  tos: boolean;
}

const schema = yup.object<RegistrationFormValues>().shape({
  phoneNumber: yup.string().required("Введите номер телефона")
    .matches(validations.phoneNumber.pattern.value, validations.phoneNumber.pattern.message),
  email: yup.string().required("Введите email").email("Введите корректный email"),
  password: yup.string().required("Введите пароль")
    .matches(validations.password.pattern.value, validations.password.pattern.message),
  confirmPassword: yup.string().required("Подтвердите пароль")
    .oneOf([yup.ref('password'), null], 'Пароли должны совпадать'),
  tos: yup.boolean().isTrue('Необходимо подтвердить согласие с условиями'),
})

export const RegistrationPage: FC = () => {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { id, token } = useAppSelector(state => state.auth);

  const methods = useForm<RegistrationFormValues>({
    mode: 'onChange',
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      tos: false
    },
  });

  const matchPasswords = {
    ...validations.password,
    validate: (value: string) => value === methods.watch('password') || 'Пароли не совпадают'
  };

  const isPasswordChanged = useWatch({ control: methods?.control, name: 'password'})

  const {
    formState: {isValid, dirtyFields: {confirmPassword}},
    trigger,
  } = methods;

  useEffect(() => {
    if (confirmPassword) {
      trigger('confirmPassword');
    }
  }, [isPasswordChanged]);

  useEffect(() => {
    console.log(id, token)
    if (id && token) {
      navigate(routesPath.ordersList);
    }
  }, [id, token]);

  const onSubmit = (data: any) => {
    dispatch(
      registration({
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber.replace(/[^0-9.]/g, '')
      })
    );
  };

  return (
    <div className="bg-background h-fit items-center flex flex-col justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Регистрация</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-6">
                  <FormField
                    control={methods.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Номер телефона</FormLabel>
                        <FormControl>
                          <InputMask
                            mask="+7(999)999-99-99"
                            maskChar="_"
                            {...field}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                          >
                            {(inputProps) => (
                              <Input
                                {...inputProps}
                                placeholder="+7 (___) ___-__-__"
                              />
                            )}
                          </InputMask>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={methods.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Адрес электронной почты</FormLabel>
                        <FormControl>
                          <Input type='email' placeholder="kapital@mail.ru" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={methods.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Пароль</FormLabel>
                        <FormControl>
                          <PasswordInput {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={methods.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Повтор пароля</FormLabel>
                        <FormControl>
                          <PasswordInput {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={methods.control}
                    name="tos"
                    render={({ field }) => (
                      <FormItem>
                        <div className='flex items-start gap-3'>
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormLabel>
                          Подтвердить согласие с Пользовательским соглашением и Политикой обработки персональных данных
                        </FormLabel>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex flex-col gap-3">
                    <Button type="submit" disabled={!isValid} className="w-full hover:cursor-pointer">
                      Зарегистрироваться
                    </Button>
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
