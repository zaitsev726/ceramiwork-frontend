import React, { FC } from 'react';
import { ProjectViewResponse } from '@/clients/projects/root/dto/response/ProjectViewResponse';
import {
  useFindProjectByIdQuery,
  usePatchProjectMutation
} from '@/clients/projects/root/projectApi';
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
import { Textarea } from '@/components/ui/textarea';
import { CardContent, CardFooter } from '@/components/ui/card';
import { ActionButton } from '@/components/ui/custom/ActionButton';
import { useActionWithToast } from '@/hooks/useActionWithToast';
import { Save } from 'lucide-react';

export const EditRootProject: FC<{ projectId: string }> = ({ projectId }) => {
  const projectQuery = useFindProjectByIdQuery(projectId);

  return (
    <QueryHandler {...projectQuery}>
      {project => <EditRootProjectForm project={project} />}
    </QueryHandler>
  );
};

type RootProjectFormValues = {
  title: string;
  shortDescription: string;
  description: string;
};

const schema = yup.object<RootProjectFormValues>().shape({
  title: yup.string().required('Введите название проекта'),
  shortDescription: yup.string().optional(),
  description: yup.string().optional()
});

const EditRootProjectForm: FC<{ project: ProjectViewResponse }> = ({ project }) => {
  const form = useForm<RootProjectFormValues>({
    resolver: yupResolver(schema as unknown),
    defaultValues: {
      title: project.title,
      shortDescription: project.shortDescription,
      description: project.description
    },
    mode: 'onChange' // Валидация при каждом изменении для корректной работы isDirty
  });

  const [patchProject, patchState] = usePatchProjectMutation();

  // Используем хук для обработки мутации с уведомлениями
  const saveAction = useActionWithToast(patchProject, patchState, {
    successMessage: 'Информация о проекте успешно обновлена',
    errorMessage: 'Не удалось обновить информацию о проекте',
    onSuccess: () => {
      // Сбрасываем состояние формы с новыми значениями после успешного сохранения
      form.reset(form.getValues(), {
        keepValues: true,
        keepDirty: false,
        keepTouched: false
      });
    }
  });

  const onSubmit = async (data: RootProjectFormValues) => {
    await saveAction.execute({ projectId: project.id, body: { ...data, published: false } });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <CardContent className='space-y-6 pt-6'>
          <FormField
            control={form.control}
            name='title'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Название проекта</FormLabel>
                <FormControl>
                  <Input placeholder='Введите название проекта' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='shortDescription'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Короткое описание проекта</FormLabel>
                <FormControl>
                  <Textarea placeholder='Введите краткое описание' {...field} />
                </FormControl>
                <FormDescription>
                  Описание проекта для каталога. Сделайте его кратким и ёмким.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='description'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Подробное описание проекта</FormLabel>
                <FormControl>
                  <Textarea placeholder='Введите описание проекта' {...field} />
                </FormControl>
                <FormDescription>
                  Описание проекта на отдельной странице. Не ограничивайте себя!
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
        <CardFooter className='flex justify-end gap-4'>
          <ActionButton
            type='submit'
            disabled={
              !form.formState.isValid || form.formState.isLoading || !form.formState.isDirty
            }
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
