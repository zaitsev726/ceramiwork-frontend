import { FC, useEffect } from 'react';

import {
  Cross, 
  SignLogo,
  ModalValid,
} from 'assets/icons';

import { getSignUrl, finishSignAuth } from 'store/documents/actions';
import { UserInSignAuthenticationStatuses } from 'store/documents/types';
import { useAppDispatch, useAppSelector } from 'store';
import { setSignStatus } from 'store/documents/reducer';
import { Button } from "primereact/button";

const signText = {
  NOT_STARTED: {
    title: 'Авторизуйтесь в',
    description1:
      'Для дальнейшей работы с документами физ. лиц необходимо авторизоваться и подтвердить работу с платформой Калитка в Контур.Сайн — сервисе для электронного документооборота.',
    description2:
      'Нажмите на кнопку Зарегистрироваться, чтобы пройти регистрацию на сервисе, или на кнопку Войти, чтобы авторизоваться.'
  },
  IN_PROCESS: {
    title: 'Ожидание подтверждения',
    description1: 'Осуществляется синхронизация учетных записей',
    description2:
      'Пожалуйста, убедитесь, что Вы подтвердили работу с сервисом Калитка в Контур.Сайн. После выполнения всех действий нажмите на кнопку Подтвердить'
  },
  FINISHED: {
    title: 'Синхронизация учетных записей успешно завершена',
    description1: '',
    description2: 'Теперь Вам доступен кабинет партнера!'
  }
};

interface Props {
  close: () => void;
}

const SignModal: FC<Props> = ({ close }) => {
  const dispatch = useAppDispatch();

  const { signProcessStatus } = useAppSelector(state => state.documents);

  useEffect(() => {
    if (signProcessStatus === UserInSignAuthenticationStatuses.NOT_STARTED) {
      dispatch(getSignUrl());
    }
  }, []);

  const handleAuthButton = async () => {
    const response = await dispatch(getSignUrl());
    if (response?.meta?.requestStatus === 'fulfilled' && !!response?.payload) {
      window.open(
        response?.payload.toString(),
        '_blank'
      );
      dispatch(setSignStatus(UserInSignAuthenticationStatuses.IN_PROCESS));
    }
  };

  return (
    <div className='modal modal--medium'>
      <div className='modal__wrapper'>
        <Cross
          className='modal__close'
          onClick={() => {close()}}
        />
        <div className="modal__header modal-header sign-modal-header">
          <p className="modal-header__title sign-modal-header__title">
            {signText[signProcessStatus].title}
            {signProcessStatus === UserInSignAuthenticationStatuses.NOT_STARTED && (
              <SignLogo className='documents-sign-block-info__logo'/>
            )}
          </p>
        </div>

        <div className="modal__main modal-main sign-modal-main">
          <p className="modal-main__text modal-main__text--center">{signText[signProcessStatus].description1}</p>

          {signProcessStatus === UserInSignAuthenticationStatuses.IN_PROCESS && (
            <p className="modal-main__text modal-main__text--center">
              <img
                src='src\assets\images\spinner.gif'
                alt=''
                className='documents-sign-block-info__gif'
              />
            </p>
          )}

          {signProcessStatus === UserInSignAuthenticationStatuses.FINISHED && (
            <p className="modal-main__text modal-main__text--center">
              <ModalValid className="documents-sign-block-info__img documents-sign-block-info__img--valid" />
              {/* <ModalError className="documents-sign-block-info__img documents-sign-block-info__img--error" /> */}
            </p>
          )}

          <p className="modal-main__text modal-main__text--center">{signText[signProcessStatus].description2}</p>
        </div>

        <div className="modal__buttons modal-buttons sign-modal-buttons">
          {signProcessStatus === UserInSignAuthenticationStatuses.NOT_STARTED ? (
            <>
              <Button
                className='modal-buttons__item modal-buttons__item--lonely sign-modal-buttons__item'
                onClick={() => {
                  handleAuthButton();
                }}>
                Войти
              </Button>
            </>
          ) : signProcessStatus === UserInSignAuthenticationStatuses.IN_PROCESS ? (
            <a
              href='#'
              className='modal-buttons__item modal-buttons__item--lonely modal-buttons__item--active sign-modal-buttons__item--active'
              onClick={() => dispatch(finishSignAuth())}>
              Подтвердить
            </a>
          ) : signProcessStatus === UserInSignAuthenticationStatuses.FINISHED ? (
            <a
              href='#'
              className='modal-buttons__item modal-buttons__item--lonely modal-buttons__item--active sign-modal-buttons__item--active'
              onClick={() => dispatch(finishSignAuth())}>
              Перейти
            </a>
          ) : (
            <>
              <a href='' target='_blank' className='modal-buttons__item sign-modal-buttons__item'>
                Закрыть
              </a>
                <a
                  href=''
                  target='_blank'
                  className='modal-buttons__item modal-buttons__item--active sign-modal-buttons__item--active'>
                  Попробовать еще
                </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignModal;
