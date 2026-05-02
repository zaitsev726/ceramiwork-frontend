import { FC, useEffect, useState } from "react";
import {
  BuildingStructuresArrow,
  GlobalCheck,
  Info,
  LkLogoDiadoc,
  LkLogoSine, LKOffer,
  LkOrg,
  LkUser
} from "assets/icons";
import { NavLink } from "react-router-dom";
import { formatPhoneNumber } from "utils/formatPhoneNumber";
import { useFormContext } from "react-hook-form";
import { UserInSignAuthenticationStatuses } from "store/documents/types";
import { useAppDispatch, useAppSelector } from "store";
import { requestEmailConfirmation } from "store/auth/actions";
import { routesPath } from "routes";
import { useNavigate } from "react-router";
import { EmailType, KonturStatusType } from "store/profile/types";
import { getCommercialCategories, getOffer, getWorksOffersCategories } from "store/commercial/actions";
import { getDiadocStatus, getSignStatus } from "store/profile/actions";
import { Roles } from "store/auth/types";
import { PartnerType } from "services/api/partnersApi";
import { setSignStatus } from "store/documents/reducer";

const ProfileInfo: FC<{
  toggle: any,
  orgPage: any,
  individualPage: any,
  setIsShowOffers: any,
  setIsShowWorkOffer: any,
  toggleShowSignConfirmation: any,
  toggleIsShowDiadocConfirmation: any,
}> = ({toggle, orgPage, individualPage, setIsShowOffers, setIsShowWorkOffer, toggleShowSignConfirmation, toggleIsShowDiadocConfirmation}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { authUserPreview } = useAppSelector(state => state.auth);
  const { signStatus } = useAppSelector(state => state.documents);
  const { signProcessStatus } = useAppSelector(state => state.documents);
  const { organizationPreview, individualUserPreview, konturInfo } = useAppSelector(state => state.profile)
  const { getValues } = useFormContext();

  useEffect(() => {
    if (authUserPreview.roles == Roles.ADMIN) {
      dispatch(getDiadocStatus());
      dispatch(getSignStatus());
    }
  }, []);

  const isValidSignStatus = () => {
    let isValidSign = false;

    switch (signStatus) {
      case UserInSignAuthenticationStatuses.NOT_STARTED:
        isValidSign = false;
        break;
      case UserInSignAuthenticationStatuses.IN_PROCESS:
        isValidSign = false;
        break;
      case UserInSignAuthenticationStatuses.FINISHED:
        isValidSign = true;
        break;
      default:
        break;
    }

    return isValidSign;
  };

  const handleConfirmEmail = () => {
    dispatch(requestEmailConfirmation(authUserPreview.id))
  };

  const showDiadoc = () : boolean => {
    return !!(authUserPreview.roles == Roles.ADMIN && organizationPreview?.organization?.id);
  }

  const showSign = () : boolean => {
    return !!(authUserPreview.roles == Roles.ADMIN && individualUserPreview?.authUserId);
  }

  const setSignStep = () => {
    if (konturInfo?.signStatus === 'NOT_STARTED' && signProcessStatus === UserInSignAuthenticationStatuses.NOT_STARTED ) {
      dispatch(setSignStatus(UserInSignAuthenticationStatuses.NOT_STARTED))
    } else if (konturInfo?.signStatus === 'IN_PROCESS' || signProcessStatus === UserInSignAuthenticationStatuses.IN_PROCESS) {
      dispatch(setSignStatus(UserInSignAuthenticationStatuses.IN_PROCESS))
    }
    dispatch(setSignStatus(UserInSignAuthenticationStatuses.NOT_STARTED))
    toggleShowSignConfirmation();
  }

  const setDiadocStep = () => {
    toggleIsShowDiadocConfirmation();
  }

  return (
      <>
        <div className='profile-info__item profile-info-data'>
          <div className='profile-info-data__verification'>
            {showSign() && (
            <div
              className={`profile-sine__item profile-sine-item ${konturInfo?.signStatus === KonturStatusType.FINISHED ? 'profile-sine-item--valid' : 'profile-sine-item--error'}`}
            >
              <LkLogoSine className='profile-sine-item__logo'/>
              <GlobalCheck className='profile-sine-item__check'/>
              <div className='profile-sine-item__tooltip profile-sine-item-tooltip'>
                <div className='profile-sine-item-tooltip__wrapper'>
                  <span className='profile-sine-item-tooltip__text'>
                    {konturInfo?.signStatus === 'NOT_STARTED'
                      ? 'Верификация на сервисе не подтверждена'
                      : konturInfo?.signStatus === 'IN_PROCESS'
                        ? 'Верификация на сервисе не подтверждена'
                        : 'Верификация на сервисе не подтверждена' }
                  </span>
                  <div
                    className='profile-sine-item-tooltip__link'
                    onClick={() => setSignStep()}
                  >
                    Подтвердить
                    <BuildingStructuresArrow className='profile-sine-item-tooltip__icon'/>
                  </div>
                </div>
              </div>
            </div>
            )}
            {showDiadoc() && (
            <div
                className={`profile-sine__item profile-sine-item ${konturInfo?.diadocStatus === KonturStatusType.FINISHED ? 'profile-sine-item--valid' : 'profile-sine-item--error'}`}
            >
              <LkLogoDiadoc className='profile-sine-item__logo'/>
              <GlobalCheck className='profile-sine-item__check'/>
              <div className='profile-sine-item__tooltip profile-sine-item-tooltip'>
                <div className='profile-sine-item-tooltip__wrapper'>
                  <span className='profile-sine-item-tooltip__text'>
                    {konturInfo?.diadocStatus === 'NOT_STARTED'
                      ? 'Верификация на сервисе не подтверждена'
                      : konturInfo?.diadocStatus === 'IN_PROCESS'
                        ? 'Верификация на сервисе не подтверждена'
                        : 'Верификация на сервисе не подтверждена' }
                  </span>
                    <div
                      className='profile-sine-item-tooltip__link'
                      onClick={() => setDiadocStep()}
                    >
                      Подтвердить
                      <BuildingStructuresArrow className='profile-sine-item-tooltip__icon'/>
                    </div>
                </div>
              </div>
            </div>
            )}
          </div>

          <div className='profile-info-data__item'>
            <span className='profile-info__text'>Почта:</span>
            <div className='profile-info__link'>
              {getValues('email')}
              {authUserPreview.emailConfirmationStatus === EmailType.UNCONFIRMED && (
                <div className='profile-info-data__verification'>
                  <div
                    className={`profile-sine__item profile-sine-item ${isValidSignStatus() ? 'profile-sine-item--valid' : 'profile-sine-item--error'}`}
                  >
                    <Info className='profile-info__icon' onClick={handleConfirmEmail}/>
                    <div className='profile-sine-item__tooltip profile-sine-item-tooltip'>
                      <div className='profile-sine-item-tooltip__wrapper'>
                        <span className='profile-sine-item-tooltip__text'>
                          Пожалуйста, подтвердите электронную почту.
                        </span>
                        <NavLink
                          onClick={handleConfirmEmail}
                          to={routesPath.emailConfirmation}
                          className='profile-sine-item-tooltip__link'>
                          Подтвердить
                        </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className='profile-info-data__item'>
            <span className='profile-info__text'>Номер телефона:</span>
            <div className='profile-info__link'>
              {formatPhoneNumber(getValues('phoneNumber'))}
            </div>
          </div>
        </div>

        <div className='profile-info__item'>
          <span className='profile-info__text'>Пароль:</span>
          <div
            className='profile-info__link profile-info__link--active'
            onClick={() => {
              toggle()
            }}
          >
            Редактировать
          </div>
        </div>
        <div className='profile-info__item profile-info-cards'>
          <div onClick={()=>{individualPage()}} className='profile-info-cards__item'>
            <LkUser className='profile-info-cards__icon'/>
            <div className='profile-info-cards__text'>
              {individualUserPreview?.personal?.id ? (
                'Личные данные'
              ) : (
                'Добавить личные данные'
              )}
            </div>
          </div>
          <div onClick={()=>{orgPage()}} className='profile-info-cards__item'>
            <LkOrg className='profile-info-cards__icon'/>
            <div  className='profile-info-cards__text'>
              {organizationPreview?.organization?.id ? (
                organizationPreview?.organization?.name
              ) : (
                'Добавить организацию'
              )}
            </div>
          </div>

        </div>
      </>
  );
}
export default ProfileInfo;
