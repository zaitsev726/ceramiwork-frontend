import { FC, useEffect } from 'react';
import { Input } from 'components/common/Input/input';
import { validations } from 'helpers/validations';
import staticData from 'common/static.json';
import { useAppDispatch, useAppSelector } from 'store';
import { useController, useFormContext, useWatch } from 'react-hook-form';
import { setIsIndividualEdit } from 'store/profile/reducer';
import moment from 'moment';

const text = staticData.profile;
const placeholder = staticData.profile.placeholders;

const IndividualDataEdit: FC<{ isFirstFilling: boolean }> = ({ isFirstFilling }) => {
  const dispatch = useAppDispatch();
  const { individualUserPreview, isEditing, profileEditing } = useAppSelector(
    state => state.profile
  );
  const dateOfBirthField = useController({ name: 'dateOfBirth' });
  const { reset, formState, getValues, control } = useFormContext();

  useEffect(() => {
    if (isFirstFilling) {
      dispatch(setIsIndividualEdit());
    }
  }, []);

  const dateValidation = {
    validate: (value: string) => {
      if (!value) return true;

      const date = moment(value, 'DD.MM.YYYY');

      if (
        !!value.match(/\d/g)?.length &&
        value.match(/\d/g)?.length !== '99.99.9999'.replace(/\D/g, '').length
      ) {
        return 'Поле заполнено не полностью';
      }

      if (!date.isValid()) {
        return 'Такой даты не существует';
      }

      if (date.isAfter(moment())) {
        return 'Дата рождения не может быть в будущем';
      }

      return true;
    }
  };

  const individualValuesWatch = useWatch({
    control: control,
    name: [
      'name',
      'dateOfBirth',
      'passport',
      'passportIssueDate',
      'passportIssuedBy',
      'individualInn',
      'iian',
      'residenceAddress'
    ]
  });

  const isIndividualCreationValid = () => {
    const values = getValues();

    const isNameValid =
      !!values.name && validations.name.pattern.value.test(values.name) && values.name.length >= 2;
    const dobDate = moment(values.dateOfBirth, 'DD.MM.YYYY');
    const isDateOfBirthValid =
      !!values.dateOfBirth &&
      values.dateOfBirth.match(/\d/g)?.length === 8 &&
      dobDate.isValid() &&
      !dobDate.isAfter(moment());
    const isPassportValid = !!values.passport && values.passport.match(/\d/g)?.length === 10;
    const issueDate = moment(values.passportIssueDate, 'DD.MM.YYYY');
    const isPassportIssueDateValid =
      !!values.passportIssueDate &&
      values.passportIssueDate.match(/\d/g)?.length === 8 &&
      issueDate.isValid() &&
      !issueDate.isAfter(moment());
    const isPassportIssuedByValid =
      !!values.passportIssuedBy &&
      validations.passportIssuedBy.pattern.value.test(values.passportIssuedBy) &&
      values.passportIssuedBy.length >= 10;
    const isInnValid = !!values.individualInn && values.individualInn.match(/\d/g)?.length === 12;
    const isIianValid = !!values.iian && values.iian.match(/\d/g)?.length === 11;
    const isResidenceAddressValid =
      !!values.residenceAddress &&
      validations.registrationAddr.pattern.value.test(values.residenceAddress) &&
      values.residenceAddress.length >= 10;

    return (
      isNameValid &&
      isDateOfBirthValid &&
      isPassportValid &&
      isPassportIssueDateValid &&
      isPassportIssuedByValid &&
      isInnValid &&
      isIianValid &&
      isResidenceAddressValid
    );
  };

  return (
    <>
      <div className='profile-data__item profile-details'>
        <h2 className='profile-data__title'>Паспортные данные</h2>
        <div className='profile-details__wrapper'>
          <Input
            name='name'
            validations={validations.name}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.name}
            label={text.fullName}
            disabled={!profileEditing.isIndividualEdit}
          />
          <Input
            name='dateOfBirth'
            mask={'99.99.9999'}
            // validations={dateValidation}
            customRules={dateValidation}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            label={text.date}
            placeholder={placeholder.dateOfBirth}
            disabled={!profileEditing.isIndividualEdit}
          />
          <Input
            name='passport'
            mask={'9999 999999'}
            validations={validations.mask}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.passport}
            label={text.passport}
            disabled={!profileEditing.isIndividualEdit}
          />
          <Input
            name='passportIssuedBy'
            validations={validations.passportIssuedBy}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.passportIssuedBy}
            label={text.passportIssuedBy}
            disabled={!profileEditing.isIndividualEdit}
          />
          <Input
            name='passportIssueDate'
            mask={'99.99.9999'}
            customRules={dateValidation}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.passportIssueDate}
            label={text.passportIssueDate}
            disabled={!profileEditing.isIndividualEdit}
          />
          <Input
            name='individualInn'
            mask='999999999999'
            validations={validations.mask}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.inn}
            label={text.inn}
            disabled={!profileEditing.isIndividualEdit}
          />
          <Input
            name='iian'
            mask='99999999999'
            validations={validations.mask}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.snils}
            label={text.snils}
            disabled={!profileEditing.isIndividualEdit}
          />
          <Input
            name='residenceAddress'
            validations={validations.registrationAddr}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.residenceAddress}
            label={text.registrationAddress}
            disabled={!profileEditing.isIndividualEdit}
          />
        </div>
        {!isFirstFilling && (
          <>
            {!profileEditing.isIndividualEdit && (
              <div className='profile__buttons profile-buttons profile-buttons--info'>
                <button
                  type='button'
                  onClick={e => {
                    dispatch(setIsIndividualEdit());
                  }}
                  disabled={profileEditing.isBankEdit}
                  className={`profile-data__button profile-data__button--${
                    profileEditing.isBankEdit ? 'disabled' : 'active'
                  }`}>
                  Редактировать
                </button>
              </div>
            )}
            {profileEditing.isIndividualEdit && (
              <div className='profile__buttons profile-buttons'>
                <button
                  type='button'
                  onClick={() => {
                    reset();
                    dispatch(setIsIndividualEdit());
                  }}
                  className='profile-data__button'>
                  Отменить
                </button>
                <button
                  type='submit'
                  className={`profile-data__button profile-data__button--${
                    isIndividualCreationValid() && formState.isDirty ? 'active' : 'disabled'
                  }`}
                  disabled={!isIndividualCreationValid() || !formState.isDirty}>
                  Сохранить
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};
export default IndividualDataEdit;
