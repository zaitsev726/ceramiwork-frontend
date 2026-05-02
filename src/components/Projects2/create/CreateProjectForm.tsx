import React, { FC } from 'react';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { CreateProjectRequest } from '@/clients/projects/root/dto/request/CreateProjectRequest';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCreateProjectMutation } from '@/clients/projects/root/projectApi';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

const schema = yup.object().shape({
  title: yup.string().required("Введите название проекта"),
  type: yup.mixed<ProjectType>().required("Укажите тип участия"),
})

export const CreateProjectForm: FC<{
  parentProjectId?: string;
  afterSubmit: () => void
}> = ({afterSubmit, parentProjectId}) => {
  const [createProject] = useCreateProjectMutation();

  const form = useForm<CreateProjectRequest>({
    resolver: yupResolver(schema),
  })

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { isValid, isLoading },
  } = form;

  const onSubmit = (data: CreateProjectRequest) => {
    console.log("Форма сохранена", data);
    try {
      createProject({...data, parentProjectId: parentProjectId}).unwrap();
      afterSubmit()
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className='flex flex-col gap-4' >
        <FormField
          control={control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Наименование проекта</FormLabel>
              <FormControl>
                <Input placeholder="Введите название проекта" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Тип проекта</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите тип проекта" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="GROUP">Проект - группа. Не для продажи</SelectItem>
                  <SelectItem value="LOAN_AGREEMENT">Продажа по договору займа</SelectItem>
                  <SelectItem value="PURCHASE_AGREEMENT">Продажа по договору Купли-Продажи</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        </div>

        <CardFooter className="flex justify-center m-2">
          <Button type="submit" disabled={isLoading || !isValid}>{isLoading ? 'Сохранение...' : 'Сохранить'}</Button>
        </CardFooter>
      </form>
    </Form>
  );
}