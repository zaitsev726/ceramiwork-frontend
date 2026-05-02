import { BankAccountDetails } from "store/profile/types";

export const BankData = ({bankData}: {bankData: BankAccountDetails}) => {
    return (
      <div className="user-card-data__items user-card-data-items">
        <div className="user-card-data-items__item user-card-data-items-item">
          <div className="user-card-data-items-item__name">Наименование банка</div>
          <div className="user-card-data-items-item__info">{bankData?.bankName}</div>
        </div>
        <div className="user-card-data-items__item user-card-data-items-item">
          <div className="user-card-data-items-item__name">БИК</div>
          <div className="user-card-data-items-item__info">{bankData?.bic}</div>
        </div>
        <div className="user-card-data-items__item user-card-data-items-item">
          <div className="user-card-data-items-item__name">ИНН</div>
          <div className="user-card-data-items-item__info">{bankData?.inn}</div>
        </div>
        <div className="user-card-data-items__item user-card-data-items-item">
          <div className="user-card-data-items-item__name">Расчетный счет</div>
          <div className="user-card-data-items-item__info">{bankData?.bankAccount}</div>
        </div>
        <div className="user-card-data-items__item user-card-data-items-item">
          <div className="user-card-data-items-item__name">Корреспондентский счет</div>
          <div className="user-card-data-items-item__info">{bankData?.correspondentAccount}</div>
        </div>
      </div>
    );
};
