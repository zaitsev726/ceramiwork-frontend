import React, { FC, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { useForm } from 'react-hook-form';

import { getUserNew, login } from 'store/auth/actions';
import { getUserIndividual, getUserOrganization } from 'store/profile/actions'; // удалить
import { useAppDispatch, useAppSelector } from 'store';

import { TOKEN_STORAGE_KEY } from 'common/constants';
import { useLocalStorage } from 'hooks/useLocalStorage';
import { validations } from 'helpers/validations';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PasswordInput } from '../ui/custom/PasswordInput';

type LoginFormValues = {
  email: string;
  password: string;
};

const schema = yup.object<LoginFormValues>().shape({
  email: yup.string().required('Введите email').email('Введите корректный email'),
  password: yup
    .string()
    .required('Введите пароль')
    .matches(validations.password.pattern.value, validations.password.pattern.message)
});

export const LoginPage: FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { token, authUserPreview } = useAppSelector(state => state.auth);
  const [user, setUser] = useLocalStorage(TOKEN_STORAGE_KEY, token);

  useEffect(() => {
    if (authUserPreview?.userId) {
      dispatch(getUserNew());
      dispatch(getUserIndividual());
      dispatch(getUserOrganization());
    }
  }, [authUserPreview?.userId]);

  const methods = useForm<LoginFormValues>({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data: any) => {
    dispatch(login(data));
  };

  const registrationAction = () => {
    navigate('/registration');
  };

  const passwordRestore = () => {
    navigate('/password-restore');
  };

  return (
    <div className='bg-background h-fit items-center flex flex-col justify-center gap-6 p-6 md:p-10'>
      <div className='w-full max-w-sm'>
        <Card>
          <CardHeader>
            <CardTitle>Вход</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...methods}>
              <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className='flex flex-col gap-6'>
                  <FormField
                    control={methods.control}
                    name='email'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Адрес электронной почты</FormLabel>
                        <FormControl>
                          <Input type='email' placeholder='kapital@mail.ru' {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={methods.control}
                    name='password'
                    render={({ field }) => (
                      <FormItem>
                        <div className='flex items-center justify-between'>
                          <FormLabel>Пароль</FormLabel>
                          <FormDescription>
                            <Button
                              variant='link'
                              className='hover:cursor-pointer'
                              onClick={passwordRestore}>
                              Забыли пароль?{' '}
                            </Button>
                          </FormDescription>
                        </div>
                        <FormControl>
                          <PasswordInput {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className='flex flex-col gap-3'>
                    <Button type='submit' className='w-full hover:cursor-pointer'>
                      Войти
                    </Button>
                  </div>
                </div>
                <div className='mt-4 text-center text-sm'>
                  Нет аккаунта?{' '}
                  <Button
                    variant='link'
                    className='hover:cursor-pointer'
                    onClick={registrationAction}>
                    Зарегистрироваться
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
