import { FC, useEffect} from 'react';
import { Cross, DiadocLogo, ModalError, ModalValid } from 'assets/icons';
import { useAppDispatch, useAppSelector } from 'store';
import { KonturStatusType } from "store/profile/types";
import { finishDiadocAuth, getDiadocLink } from "store/profile/actions";
import { Button } from "primereact/button";
import { clearDiadocCode, setDiadocStatus } from "store/profile/reducer";
import { routesPath } from "routes";
import { useNavigate } from "react-router-dom";

const diadocText = {
  NOT_STARTED: {
    title: 'Авторизуйтесь в',
    description1:
      'Для дальнейшей работы с документами юр. лиц необходимо авторизоваться и подтвердить работу с платформой Калитка в Контур.Диадок — сервисе для электронного документооборота.',
    description2:
      'Нажмите на кнопку Зарегистрироваться, чтобы пройти регистрацию на сервисе, или на кнопку Войти, чтобы авторизоваться.'
  },
  IN_PROCESS: {
    title: 'Ожидание подтверждения',
    description1: 'Осуществляется синхронизация учетных записей',
    description2:
      'Пожалуйста, убедитесь, что Вы подтвердили работу с сервисом Калитка в Контур.Диадок. После выполнения всех действий нажмите на кнопку Подтвердить'
  },
  FINISHED: {
    title: 'Синхронизация учетных записей успешно завершена',
    description1: '',
    description2: 'Теперь Вам доступен кабинет партнера!'
  },
  ERROR: {
    title: 'Синхронизация учетных записей не завершена',
    description1: '',
    description2: 'К сожалению, невозможно продолжить работу в кабинете партнера\n' +
      'без подтверждения учетной записи в Контур.Диадок'
  }
};

interface Props {
  close: () => void;
  code: string | undefined;
}

const DiadocModal: FC<Props> = ({ close, code }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { konturInfo } = useAppSelector(state => state.profile);

  const {
    diadocStatus,
  } = konturInfo

  useEffect(() => {
    if (diadocStatus === KonturStatusType.NOT_STARTED) {
      dispatch(getDiadocLink());
    }
  }, []);

  useEffect(() => {
    if (!code) {
      dispatch(setDiadocStatus(KonturStatusType.IN_PROCESS));
      finishAuth(code);
    } else {
      if (diadocStatus === KonturStatusType.IN_PROCESS) {
        dispatch(setDiadocStatus(KonturStatusType.NOT_STARTED));
      }
    }
  }, []);

  const finishAuth = async (code: string) => {
    const response = await dispatch(finishDiadocAuth(code))
    if (response?.meta.requestStatus === 'fulfilled') {
      if (response?.payload) {
        dispatch(setDiadocStatus(KonturStatusType.FINISHED));
        dispatch(clearDiadocCode());
      }
    } else {
      dispatch(setDiadocStatus(KonturStatusType.ERROR));
      dispatch(clearDiadocCode());
    }
  }

  const handleAuthButton = async () => {
    const response = await dispatch(getDiadocLink());
    if (response?.meta?.requestStatus === 'fulfilled' && !!response?.payload) {
      window.open(
        response?.payload.toString(),
        '_blank'
      );
      close();
      dispatch(setDiadocStatus(KonturStatusType.IN_PROCESS));
      dispatch(clearDiadocCode());
    }
  };

  return (
    <div className='modal modal--medium'>
      <div className='modal__wrapper'>
        <Cross
          className='modal__close'
          onClick={() => {
            close();
            if (diadocStatus === KonturStatusType.ERROR) {
              navigate(routesPath.profile);
            }
            dispatch(setDiadocStatus(KonturStatusType.NOT_STARTED));
            dispatch(clearDiadocCode());
          }}
        />
        <div className="modal__header modal-header sign-modal-header">
          <p className="modal-header__title sign-modal-header__title">
            {diadocText[diadocStatus].title}
            {diadocStatus === KonturStatusType.NOT_STARTED && (
              <DiadocLogo className='documents-sign-block-info__logo'/>
            )}
          </p>
        </div>

        <div className="modal__main modal-main sign-modal-main">
          <p className="modal-main__text modal-main__text--center">{diadocText[diadocStatus].description1}</p>

          {diadocStatus === KonturStatusType.IN_PROCESS && (
            <p className="modal-main__text modal-main__text--center">
              <img
                src='src\assets\images\spinner.gif'
                alt=''
                className='documents-sign-block-info__gif'
              />
            </p>
          )}

          {diadocStatus === KonturStatusType.FINISHED && (
            <p className="modal-main__text modal-main__text--center">
              <ModalValid className="documents-sign-block-info__img documents-sign-block-info__img--valid" />
            </p>
          )}

          {diadocStatus === KonturStatusType.ERROR && (
            <p className="modal-main__text modal-main__text--center">
               <ModalError className="documents-sign-block-info__img documents-sign-block-info__img--error" />
            </p>
          )}

          <p className="modal-main__text modal-main__text--center">{diadocText[diadocStatus].description2}</p>
        </div>

        <div className="modal__buttons modal-buttons sign-modal-buttons">
          {diadocStatus === KonturStatusType.NOT_STARTED ? (
            <>
              <Button
                className='modal-buttons__item modal-buttons__item--lonely sign-modal-buttons__item'
                onClick={() => {
                  handleAuthButton();
                }}>
                Войти
              </Button>
            </>
          ) : diadocStatus === KonturStatusType.FINISHED ? (
            <a
              href='#'
              className='modal-buttons__item modal-buttons__item--lonely modal-buttons__item--active sign-modal-buttons__item--active'
              onClick={() => {
                navigate(routesPath.profile);
                close();
              }}
            >
              Перейти
            </a>
          ) : diadocStatus === KonturStatusType.ERROR && (
            <>
              <button
                className='modal-buttons__item sign-modal-buttons__item'
                onClick={() => {
                  close();
                  navigate(routesPath.profile);
                  dispatch(setDiadocStatus(KonturStatusType.NOT_STARTED));
                  dispatch(clearDiadocCode());
                }}
              >
                Закрыть
              </button>
              <button
                className='modal-buttons__item modal-buttons__item--active sign-modal-buttons__item sign-modal-buttons__item--active'
                onClick={() => {
                  handleAuthButton();
                }}
              >
                Попробовать еще
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiadocModal;
