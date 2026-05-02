import { useState } from 'react';
import { AccountType } from "store/profile/types";
import { PersonalData } from "./PersonalData";
import { IUserProfileNew } from "store/users/types";
import { BankData } from "./BankData";
import { OrganizationData } from "./OrganizationData";

export const AccountInfo = ({accountType, userData}: { accountType: AccountType, userData: IUserProfileNew }) => {
    const [showPersonalData, setShowPersonalData] = useState<boolean>(true);

    return (
      <div className="user-card__data user-card-data">
        <div className="user-card-data__header user-card-data-header">
          <span
            className={`user-card-data-header__item ${showPersonalData ? 'user-card-data-header__item--active' : ''}`}
              onClick={() => {
                setShowPersonalData(true)
              }}
          >{accountType === AccountType.legalUser ? 'Реквизиты организации' : 'Личные данные'}</span>
          <span
            className={`user-card-data-header__item ${!showPersonalData ? 'user-card-data-header__item--active' : ''}`}
              onClick={() => {
                setShowPersonalData(false)
              }}
          >Банковские реквизиты</span>
        </div>

        {showPersonalData ? (
          <>
            {accountType === AccountType.legalUser ? (
              <OrganizationData userData={userData?.organizationPreview}/>
            ) : (
              <PersonalData userData={userData?.individualUserPreview}/>
            )}
          </>
        ) : (
          <BankData bankData={accountType === AccountType.legalUser
            ? userData?.organizationPreview?.bankAccountDetails
            : userData?.individualUserPreview?.bankAccountDetails}/>
        )}
      </div>
    );
};
