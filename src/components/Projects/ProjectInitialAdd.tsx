import { FC, useState, useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { Input } from 'components/common/Input/input';
import { useAppDispatch, useAppSelector } from 'store';

import { validations } from 'helpers/validations';

import { Cross } from 'assets/icons';
import { routesPath } from 'routes';

import { Action } from '@reduxjs/toolkit';
import {clearProjectCreation, passDraftToProjectData} from "../../store/projects/root/reducer";
import {useCreateProjectMutation} from "../../store/projects/root/api";
import {ICreateProjectRequest} from "../../store/projects/root/types";

export const ProjectInitialAdd: FC<{ onClose: Action }> = ({ onClose }) => {
  // const dispatch = useAppDispatch();
  const [createProject] = useCreateProjectMutation()
  const navigate = useNavigate();
  // const { draft } = useAppSelector(state => state.projects.projectCreation);

  const methods = useForm({
    mode: 'onChange',
    defaultValues: {
      title: '',
    }
  });

  const {
    formState: { isValid }
  } = methods;

  // useEffect(() => {
  //   dispatch(clearProjectCreation());
  // }, []);

  // useEffect(() => {
  //   if (draft) {
  //     navigate(routesPath?.projectEdit.replace(':id', draft.id));
  //   }
  // }, [draft]);

  const onSubmit = async (formData: ICreateProjectRequest) => {
    try {
      // const [createProjectFn] = createProject;
      const response = await createProject({ title: formData.title }).unwrap();

      if (response && response.id) {
        navigate(`/projects/${response.id}/edit`);
      }
    } catch (error) {
      console.error('Ошибка при создании проекта:', error);
    }
  };

  return (
    <div className='overlayy'>

      {/* Введите данные о проекте */}
      <div className='modal modal--medium engineering-projects-modal'>
        <div className='modal__wrapper'>
          <Cross onClick={() => onClose()} className='modal__close' />
          <div className='modal__header modal-header'>
            <p className='modal-header__title'>Введите данные о проекте</p>
          </div>
          <div className='modal__main modal-main'>
            <FormProvider {...methods}>
              <form className='modal-main__form'>
                <Input
                  name='title'
                  type='text'
                  validations={validations.projects.name}
                  classNameInput='input-item'
                  classNameValid=''
                  classNameError=''
                  classNameLabel='input-wrapper'
                  placeholder='ЖК "Солнечный берег"'
                  label='Наименование'
                />
              </form>
            </FormProvider>
          </div>
          <div className='modal__buttons modal-buttons modal-buttons--steps'>
            <button
              onClick={() => onClose()}
              className='modal-buttons__item modal-buttons__item--steps'>
              Назад
            </button>
            <button
              onClick={methods.handleSubmit(onSubmit)}
              disabled={!isValid}
              className={`modal-buttons__item modal-buttons__item--steps ${isValid ? 'modal-buttons__item--active' : 'disabled'}`}>
              Добавить проект
            </button>
          </div>
        </div>
      </div>
      {/* /Введите данные о проекте */}
    </div>
  );
};
