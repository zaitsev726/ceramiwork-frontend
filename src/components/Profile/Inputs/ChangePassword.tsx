import { useAppDispatch, useAppSelector } from 'store';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { validations } from 'helpers/validations';
import { updatePassword } from 'store/profile/actions';
import { FC, useEffect } from "react";
import { Input } from "components/common/Input/input";
import { setNotification } from "store/ui/reducer";

const ChangePassword: FC<{toggle: any}> = ({toggle}) => {
  const { authUserPreview } = useAppSelector(state => state.auth)
  const dispatch = useAppDispatch();

  const methods = useForm({
    mode: 'onChange',
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    }
  });

  const confirmNewPassword = {
    ...validations.password,
    validate: (value: string) => value === methods.watch('newPassword') || 'Пароли не совпадают'
  };

  const matchOldPassword = {
    ...validations.password,
    validate: (value: string) => value != methods.watch('oldPassword') || 'Новый пароль совпадает со старым'
  };

  const isOldPasswordChanged = useWatch({ control: methods.control, name: 'oldPassword'})

  const isNewPasswordChanged = useWatch({ control: methods.control, name: 'newPassword'})

  const notification = {
    id: Math.random(),
    header: 'Смена пароля',
    message: 'Смена пароля прошла успешно',
    type: 'notification'
  };

  useEffect(() => {
    if (methods.getValues('newPassword')) {
      methods.trigger('newPassword');
    }
  }, [isOldPasswordChanged]);

  useEffect(() => {
    if (methods.getValues('confirmPassword')) {
      methods.trigger('confirmPassword');
    }
  }, [isNewPasswordChanged]);

  const onSubmit = () => {
    const data = {
      oldPassword: methods.getValues('oldPassword'),
      newPassword: methods.getValues('newPassword')
    };
    dispatch(updatePassword({ id: authUserPreview.id, data })).then(response => {
      if (response?.meta?.requestStatus === 'fulfilled') {
        dispatch(setNotification(notification));
      }
      toggle();
    });
  };

    return (
      <FormProvider {...methods}>
        <form
          className='password-modal__wrapper'
          onSubmit={(e)=>{e.preventDefault(); methods.handleSubmit(onSubmit)}}
        >
          <Input
            name='oldPassword'
            type='password'
            validations={validations.password}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder='Введите значение'
            label='Введите текущий пароль'
          />
          <Input
            name='newPassword'
            type='password'
            validations={matchOldPassword}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder='Введите значение'
            label='Новый пароль'
          />
          <Input
            name='confirmPassword'
            type='password'
            validations={confirmNewPassword}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder='Введите значение'
            label='Повтор пароля'
          />
          <button
            disabled={!methods.formState.isValid}
            onClick={() => onSubmit()}
            className={`password-modal__button ${!methods.formState.isValid ? 'password-modal__button--disabled' : ''}`}
          >
            Подтвердить
          </button>
        </form>
      </FormProvider>
    );
};

export default ChangePassword;
