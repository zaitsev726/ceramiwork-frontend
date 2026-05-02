import { UserOrders } from "assets/icons";
import { IUserProfileNew } from "store/users/types";
import { AccountType } from "store/profile/types";
import { useNavigate } from "react-router-dom";
import { routesPath } from "routes";
import { Dialog } from "primereact/dialog";
import { useState } from "react";
import { useDispatch } from "react-redux";

export const CommonInfo = ({userNew, accountType}:{userNew: IUserProfileNew, accountType: AccountType}) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const phoneNumber2String = (phone: string): string  => {
        if (!phone) {
            return ''
        }
        return "+".concat(phone.slice(0,1))
            .concat(" ").concat(phone.slice(1,4))
            .concat(" ").concat(phone.slice(4,7))
            .concat(" ").concat(phone.slice(7,9))
            .concat(" ").concat(phone.slice(9,11))
    }

    return (
      <div className='user-card-main__info user-card-info'>
        <div className='user-card-info__item user-card-info-data'>
          <div className='user-card-info__status'>
              Заказчик
          </div>
          <div className='user-card-info-data__item'>
            <span className='user-card-info__text'>Почта:</span>
            <div className='user-card-info__link'>{userNew?.authUserPreview?.email}</div>
          </div>

          <div className='user-card-info-data__item'>
            <span className='user-card-info__text'>Номер телефона:</span>
            <div className='user-card-info__link'>
              {phoneNumber2String(userNew?.authUserPreview?.phoneNumber)}
            </div>
          </div>
        </div>
      </div>
    )
}