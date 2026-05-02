import { FC, useEffect, useState } from 'react';
import { BackButton } from 'components/common/BackButton';
import { getUserReferral } from "store/referral/actions";
import { regions } from "store/ui/actions";
import { useAppDispatch, useAppSelector } from "store";
import {
  getPartnerByAuthId,
  getUserCommonById,
  getUserIndividualData,
  getUserOrganizationData
} from "store/users/actions";
import { useParams } from "react-router-dom";
import { AccountType } from "store/profile/types";
import { AccountInfo } from "./AccountInfo";
import { ReferralTable } from "./ReferralTable";
import { CommonInfo } from "./CommonInfo";
import { Roles } from "store/auth/types";

export const UserPage: FC = () => {
  const dispatch = useAppDispatch();
  const params = useParams();
  const { id } = params;

  const [accountType, setAccountType] = useState<AccountType>(AccountType.uncertainUser)
  const { userNew } = useAppSelector(state => state.users)
  const { userReferral } = useAppSelector(state => state.referral)

  useEffect(() => {
    if (id) {
      dispatch(getUserCommonById(id)).then(response => {
        if (response?.payload?.roles === Roles.PARTNER) {
          dispatch(getPartnerByAuthId(id))
        }
      });
      dispatch(getUserIndividualData(id));
      dispatch(getUserOrganizationData(id));
      dispatch(getUserReferral(id));
      dispatch(regions());
    }
  }, [id]);

  useEffect(() => {
    if (accountType === AccountType.uncertainUser) {
      if (userNew?.individualUserPreview?.personal?.id) {
        setAccountType(AccountType.individualUser)
      } else if (userNew?.organizationPreview?.organization?.id) {
        setAccountType(AccountType.legalUser)
      }
    }
  }, [userNew]);

  return <div className='user-card'>
    <div className='user-card__wrapper'>
      <BackButton />
      <div className='user-card__header'>
        <h1 className='title'>Карточка пользователя</h1>
      </div>
      
      <div className='user-card__main user-card-main'>
        <div className='user-card-main__photo user-card-photo'>
          <img className='user-card-photo__img' src='\src\assets\images\uncertain.png' alt='photo' />
        </div>

        <CommonInfo
          userNew={userNew}
          accountType={accountType}
        />
      </div>

      {userNew?.individualUserPreview?.personal?.id && userNew?.organizationPreview?.organization?.id && (
        <div className='user-card__toggle user-card-toggle'>
            <div
              className={`user-card-toggle__item ${accountType === AccountType.individualUser ? 'user-card-toggle__item--active' : ''}`}
              onClick={()=>{setAccountType(AccountType.individualUser)}}
            >Физ. лицо</div>
            <div
              className={`user-card-toggle__item ${accountType === AccountType.legalUser ? 'user-card-toggle__item--active' : ''}`}
              onClick={()=>{setAccountType(AccountType.legalUser)}}
            >Организация</div>
        </div>
      )}

      {accountType !== AccountType.uncertainUser && (
        <>
          <AccountInfo accountType={accountType} userData={userNew}/>

          <div className="user-card__referal user-card-referal">
            <span className="user-card-referal__text">Реферальная ссылка</span>
            <div className="user-card-referal__link">{userNew?.authUserPreview?.referralLink}</div>
          </div>

          <ReferralTable userReferral={userReferral}/>
        </>
      )}
    </div>
  </div>;
};
