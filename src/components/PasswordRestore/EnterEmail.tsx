import React, {FC} from 'react';

import {useForm} from 'react-hook-form';


import { restorePassword } from 'store/auth/actions';
import {useAppDispatch} from 'store';

import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type EnterEmailFormValues = {
  email: string;
}

const schema = yup.object<EnterEmailFormValues>().shape({
  email: yup.string().required("Введите email").email("Введите корректный email")
})

export const EnterEmailForm: FC<{
  setNextStep: () => void,
  setEmail: (email: string) => void
}> = ({setEmail, setNextStep}) => {
  const dispatch = useAppDispatch();

  const methods = useForm<EnterEmailFormValues>({
    mode: 'onChange',
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
    }
  })


  const onSubmit = async (data: any) => {
    const result = await dispatch(
      restorePassword({
        email: data.email
      })
    )
    if (result.type === 'auth/passwordRestore/fulfilled') {
      setEmail(data.email);
      setNextStep();
    }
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
                  <div className="flex flex-col gap-3">
                    <Button type="submit" className="w-full hover:cursor-pointer">
                      Далее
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
