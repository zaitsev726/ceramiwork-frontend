import {AccountType} from "../../store/profile/types";
import {useState} from "react";

const AccountTypeSelection = ({setAccountType, closeModal}) => {
    const [currAccountType, setCurrAccountType] = useState<AccountType>(AccountType.individualUser)
    return (
        <div className='profile-referal-modal__wrapper'>
            <h2 className='profile-referal-modal__title'>Вывести бонусы</h2>

            <div className='profile-referal-modal__main profile-referal-modal-main'>
                <span className='profile-referal-modal-main__text'>Выберите счет зачисления</span>
                <button
                    className={`profile-referal-modal-main__button 
                        ${currAccountType === AccountType.individualUser 
                        ? 'profile-referal-modal-main__button--active' 
                        : ''}`
                    }
                    onClick={()=>setCurrAccountType(AccountType.individualUser)}
                >
                    На личный счет
                </button>
                <button
                    className={`profile-referal-modal-main__button 
                        ${currAccountType === AccountType.legalUser
                        ? 'profile-referal-modal-main__button--active'
                        : ''}`
                    }
                    onClick={()=>setCurrAccountType(AccountType.legalUser)}
                >
                    На счет организации
                </button>
            </div>

            <div className='profile-referal-modal__buttons profile-referal-modal-buttons'>
                <button
                    className='profile-referal-modal-buttons__button'
                    onClick={()=>closeModal()}
                >
                    Назад
                </button>
                <button
                    className='profile-referal-modal-buttons__button profile-referal-modal-buttons__button--active'
                    onClick={()=>setAccountType(currAccountType)}
                >
                    Далее
                </button>
            </div>
        </div>
    );
};

export default AccountTypeSelection;
