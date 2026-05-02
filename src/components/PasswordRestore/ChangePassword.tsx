import React, {FC, useEffect} from 'react';
import {useNavigate} from 'react-router-dom';

import { useForm, useWatch } from 'react-hook-form';


import { setPassword } from 'store/auth/actions';
import {useAppDispatch} from 'store';

import {validations} from 'helpers/validations';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { routesPath } from '@/routes';
import { PasswordInput } from '@/components/ui/custom/PasswordInput';

type ChangePasswordFormValues = {
  password: string;
  confirmPassword: string;
}

const schema = yup.object<ChangePasswordFormValues>().shape({
  password: yup.string().required("Введите пароль")
    .matches(validations.password.pattern.value, validations.password.pattern.message),
  confirmPassword: yup.string().required("Подтвердите пароль")
    .oneOf([yup.ref('password'), null], 'Пароли должны совпадать'),
})

export const ChangePasswordForm: FC<{
  requestToken: string
}> = ({requestToken}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const methods = useForm<ChangePasswordFormValues>({
    mode: 'onChange',
    resolver: yupResolver(schema),
    defaultValues: {
      password: '',
      confirmPassword: ''
    }
  })

  const {
    formState: {isValid, dirtyFields: {confirmPassword}},
    trigger,
  } = methods;

  const isPasswordChanged = useWatch({ control: methods?.control, name: 'password'})

  useEffect(() => {
    if (confirmPassword) {
      trigger('confirmPassword');
    }
  }, [isPasswordChanged]);

  const onSubmit = (data: any) => {
    dispatch(
      setPassword({
        token: requestToken,
        password: data.password
      })
    );
    navigate(routesPath.login);
  };

  return (
    <div className="bg-background h-fit items-center flex flex-col justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Смена пароля</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-6">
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
                  <div className="flex flex-col gap-3">
                    <Button type="submit" className="w-full hover:cursor-pointer">
                      Подтвердить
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
