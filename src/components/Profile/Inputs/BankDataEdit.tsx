import { Input } from 'components/common/Input/input';
import { FC, useEffect, useState } from 'react';
import { validations } from 'helpers/validations';
import staticData from 'common/static.json';
import { useAppDispatch, useAppSelector } from 'store';
import { setIsBankEdit } from 'store/profile/reducer';
import { useFormContext } from 'react-hook-form';

const text = staticData.profile;
const placeholder = staticData.profile.placeholders;

const BankDataEdit: FC<{ isFirstFilling: boolean; isIndividualFilling?: boolean }> = ({
                                                                                        isFirstFilling,
                                                                                        isIndividualFilling
                                                                                      }) => {
  const { profileEditing } = useAppSelector(state => state.profile);
  const dispatch = useAppDispatch();
  const { isBankEdit } = profileEditing;
  const { reset, formState } = useFormContext();

  useEffect(() => {
    if (isFirstFilling) {
      dispatch(setIsBankEdit());
    }
  }, []);

  return (
    <div className='profile-data__item profile-bank'>
      <h2 className='profile-data__title'>Банковские реквизиты</h2>
      <div className='profile-bank__wrapper'>
        <Input
          name='bankName'
          validations={validations.bankName}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper profile-bank__input profile-bank__input--big'
          placeholder={placeholder.bankName}
          label={text.bankName}
          disabled={!isBankEdit}
        />
        <Input
          name='bic'
          mask='999999999'
          validations={validations.mask}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.bic}
          label={text.bic}
          disabled={!isBankEdit}
        />
        <Input
          name='bankInn'
          validations={validations.mask}
          mask='9999999999'
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.inn}
          label={text.inn}
          disabled={!isBankEdit}
        />
        <Input
          name='bankAccount'
          mask='99999999999999999999'
          validations={validations.mask}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.bankAccount}
          label={text.bankAccount}
          disabled={!isBankEdit}
        />
        <Input
          name='correspondentAccount'
          mask='30199999999999999999'
          validations={validations.mask}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.correspondentAccount}
          label={text.correspondentAccount}
          disabled={!isBankEdit}
        />
      </div>
      {!isFirstFilling && (
        <>
          {!isBankEdit && (
            <div className='profile__buttons profile-buttons profile-buttons--info'>
              <button
                type='button'
                onClick={e => {
                  dispatch(setIsBankEdit());
                }}
                disabled={
                  profileEditing.isOrganizationEdit ||
                  profileEditing.isIndividualEdit ||
                  isIndividualFilling
                }
                className={`profile-data__button profile-data__button--${profileEditing.isOrganizationEdit || profileEditing.isIndividualEdit || isIndividualFilling ? 'disabled' : 'active'}`}>
                Редактировать
              </button>
            </div>
          )}
          {isBankEdit && (
            <div className='profile__buttons profile-buttons'>
              <button
                type='button'
                onClick={() => {
                  reset();
                  dispatch(setIsBankEdit());
                }}
                className='profile-data__button'>
                Отменить
              </button>
              <button
                type='submit'
                className={`profile-data__button profile-data__button--${formState.isValid && formState.isDirty ? 'active' : 'disabled'}`}
                disabled={!formState.isValid || !formState.isDirty}>
                Сохранить
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
export default BankDataEdit;