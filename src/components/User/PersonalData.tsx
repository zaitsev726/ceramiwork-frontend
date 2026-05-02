import { IndividualUserPreview } from "store/users/types";
import { useAppSelector } from "store";
import { formatDate, FormatTo } from "utils/formatDate";

export const PersonalData = ({userData}: { userData: IndividualUserPreview }) => {
    const { regionMap } = useAppSelector(state => state.ui);

    const Iian2String = (iian: string):string => {
        if (!iian) {
            return ''
        }
        return iian.slice(0,3).concat("-").concat(iian.slice(3,6))
            .concat("-").concat(iian.slice(6, 9))
            .concat(" ").concat(iian.slice(9, 11))
    }

    return (
      <>
        <div className="user-card-data__areas user-card-data-areas">
          <span className="user-card-data-areas__text">Область: </span>
          <div className="user-card-data-areas__list">
            {userData?.region && (
              <div className="user-card-data-areas__item">{regionMap[userData?.region]}</div>
            )}
          </div>
        </div>

        <hr className='user-card-data__line'/>

        <div className="user-card-data__items user-card-data-items">
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">ФИО</div>
            <div className="user-card-data-items-item__info">{userData?.personal?.name}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Дата рождения</div>
            <div className="user-card-data-items-item__info">{userData?.personal?.dateOfBirth
                  && formatDate(userData?.personal?.dateOfBirth, FormatTo.client)}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Серия и номер паспорта</div>
            <div className="user-card-data-items-item__info">
                  {userData?.personal?.passport?.series}&nbsp;{userData?.personal?.passport?.number}
            </div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Кем выдан</div>
            <div className="user-card-data-items-item__info">{userData?.personal?.passport?.issuedBy}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Когда выдан</div>
            <div className="user-card-data-items-item__info">{userData?.personal?.passport?.issueDate
                  && formatDate(userData?.personal?.passport?.issueDate, FormatTo.client)}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">Адрес регистрации</div>
            <div className="user-card-data-items-item__info">{userData?.personal?.residenceAddress}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">ИНН</div>
            <div className="user-card-data-items-item__info">{userData?.personal?.inn}</div>
          </div>
          <div className="user-card-data-items__item user-card-data-items-item">
            <div className="user-card-data-items-item__name">СНИЛС</div>
            <div className="user-card-data-items-item__info">{Iian2String(userData?.personal?.iian)}</div>
          </div>
        </div>
      </>
    );
};
