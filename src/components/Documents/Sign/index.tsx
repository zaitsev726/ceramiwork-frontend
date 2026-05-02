import { FC, useEffect } from 'react';

import { SignLogo, SignValid, SignError } from 'assets/icons';

import { getSignUrl, finishSignAuth } from 'store/documents/actions';
import { UserInSignAuthenticationStatuses, SignProcessStatus } from 'store/documents/types';
import { useAppDispatch, useAppSelector } from 'store';
import { setSignStatus } from 'store/documents/reducer';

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

export const DocumentsSignPage: FC = () => {
  const dispatch = useAppDispatch();

  const { signAuthUrl, signProcessStatus } = useAppSelector(state => state.documents);

  useEffect(() => {
    dispatch(getSignUrl());
  }, []);

  return (
    <div className='documents-sign'>
      <div className='documents-sign__block documents-sign-block'>
        <div className='documents-sign-block__info documents-sign-block-info'>
          <h1 className='documents-sign-block-info__title'>
            {signText[signProcessStatus].title}
            {signProcessStatus === UserInSignAuthenticationStatuses.NOT_STARTED && (
              <SignLogo className='documents-sign-block-info__logo' />
            )}
          </h1>

          <p className='documents-sign-block-info__text'>
            {signText[signProcessStatus].description1}
          </p>

          {signProcessStatus === UserInSignAuthenticationStatuses.IN_PROCESS && (
            <>
              <img
                src='src\assets\images\spinner.gif'
                alt=''
                className='documents-sign-block-info__gif'
              />
              {/* <SignValid className='documents-sign-block-info__img documents-sign-block-info__img--valid' />
              <SignError className='documents-sign-block-info__img documents-sign-block-info__img--error' /> */}
            </>
          )}

          <p className='documents-sign-block-info__text'>
            {signText[signProcessStatus].description2}
          </p>
        </div>

        <div className='documents-sign-block__buttons'>
          {signProcessStatus === UserInSignAuthenticationStatuses.NOT_STARTED ? (
            <>
              <a
                href={signAuthUrl}
                target='_blank'
                className='documents-sign-block__button'
                onClick={() =>
                  dispatch(setSignStatus(UserInSignAuthenticationStatuses.IN_PROCESS))
                }>
                Войти
              </a>
              <a
                href={signAuthUrl}
                target='_blank'
                className='documents-sign-block__button documents-sign-block__button--active'
                onClick={() =>
                  dispatch(setSignStatus(UserInSignAuthenticationStatuses.IN_PROCESS))
                }>
                Зарегистрироваться
              </a>
            </>
          ) : signProcessStatus === UserInSignAuthenticationStatuses.IN_PROCESS ? (
            <a
              href='#'
              className='documents-sign-block__button documents-sign-block__button--active'
              onClick={() => dispatch(finishSignAuth())}>
              Подтвердить
            </a>
          ) : signProcessStatus === UserInSignAuthenticationStatuses.FINISHED ? (
            <a
              href='#'
              className='documents-sign-block__button documents-sign-block__button--active'
              onClick={() => dispatch(finishSignAuth())}>
              Перейти
            </a>
          ) : (
            <>
              <a href='' target='_blank' className='documents-sign-block__button'>
                Закрыть
              </a>
              <a
                href=''
                target='_blank'
                className='documents-sign-block__button documents-sign-block__button--active'>
                Попробовать еще
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
