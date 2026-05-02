import { FC, useEffect, useState } from 'react';
import { Input } from 'components/common/Input/input';
import { validations } from 'helpers/validations';
import { useAppDispatch, useAppSelector } from 'store';
import { useController, useFormContext, useWatch } from 'react-hook-form';
import staticData from 'common/static.json';
import { setIsOrganizationEdit } from 'store/profile/reducer';
import { AuthorityGround, OrganizationType } from 'store/profile/types';
import { getUserOrganization } from 'store/profile/actions';

const text = staticData.profile;
const placeholder = staticData.profile.placeholders;

const orgForm = [
  {
    name: 'Юридическое лицо',
    value: OrganizationType.JURIDICAL_PERSON
  },
  {
    name: 'Индивидуальный предприниматель',
    value: OrganizationType.SOLO_ENTREPRENEUR
  }
];

const authorityGround = [
  {
    name: 'Устав',
    value: AuthorityGround.ARTICLES_OF_ASSOCIATION
  },
  {
    name: 'Доверенность',
    value: AuthorityGround.POWER_OF_ATTORNEY
  }
];

const entrepreneurAuthorityGround = [
  {
    name: 'ОГРНИП',
    value: AuthorityGround.OGRNIP
  },
  {
    name: 'Доверенность',
    value: AuthorityGround.POWER_OF_ATTORNEY
  }
];

const OrgDataEdit: FC<{ isFirstFilling: boolean; cancelAction?: () => void }> = ({
  isFirstFilling,
  cancelAction
}) => {
  const dispatch = useAppDispatch();
  const { organizationPreview, profileEditing } = useAppSelector(state => state.profile);
  const { isOrganizationEdit } = profileEditing;

  const { field: selectedOrgForm2 } = useController({ name: 'selectedOrgForm' });
  const { field: authority } = useController({ name: 'authorityGround' });

  const { reset, formState, getValues, control } = useFormContext();
  const [selectAuthorityGround, setSelectAuthorityGround] = useState(authorityGround);
  const [isSecondEdit, setIsSecondEdit] = useState<boolean>(false);

  useEffect(() => {
    dispatch(getUserOrganization());
  }, []);

  useEffect(() => {
    setIsSecondEdit(false);
    if (isFirstFilling) {
      dispatch(setIsOrganizationEdit());
    }
    if (organizationPreview?.organization?.id) {
      setIsSecondEdit(true);
    }
  }, [organizationPreview?.organization?.id]);

  useEffect(() => {
    if (selectedOrgForm2.value === OrganizationType.SOLO_ENTREPRENEUR) {
      setSelectAuthorityGround(entrepreneurAuthorityGround);
    } else {
      setSelectAuthorityGround(authorityGround);
    }

    if (
      selectedOrgForm2.value === OrganizationType.JURIDICAL_PERSON &&
      getValues('inn').length > 10
    ) {
      reset({
        ...getValues(),
        inn: getValues('inn').slice(0, 10)
      });
    }
  }, [selectedOrgForm2.value]);

  const orgValuesWatch = useWatch({
    control: control,
    name: [
      'orgName',
      'legalAddress',
      'selectedOrgForm',
      'inn',
      'ogrn',
      'ogrnip',
      'kpp',
      'responsiblePersonName',
      'authorityGround'
    ]
  });

  const isOrganizationCreationValid = () => {
    const values = getValues();

    const isOrgNameValid =
      values.orgName &&
      validations.orgName.pattern.value.test(values.orgName) &&
      values.orgName.length >= 2;
    const isSelectedOrgFormValid = !!values.selectedOrgForm;
    const isLegalAddressValid =
      validations.legalAddress.pattern.value.test(values.legalAddress) &&
      values.legalAddress.length >= 2;
    const isInnValid =
      values.selectedOrgForm === OrganizationType.SOLO_ENTREPRENEUR
        ? values.inn && values.inn.match(/\d/g)?.length === 12
        : values.inn && values.inn.match(/\d/g)?.length === 10;
    const isOgrnValid = values.ogrn && values.ogrn.match(/\d/g)?.length === 13;
    const isOgrnipValid = values.ogrnip && values.ogrnip.match(/\d/g)?.length === 15;
    const isKppValid = values.kpp && values.kpp.match(/\d/g)?.length === 9;
    const isResponsiblePersonNameValid =
      values.responsiblePersonName &&
      validations.name.pattern.value.test(values.responsiblePersonName) &&
      values.responsiblePersonName.length >= 2;
    const isAuthorityGroundValid = !!values.authorityGround;

    if (values.selectedOrgForm === OrganizationType.JURIDICAL_PERSON) {
      return (
        isSelectedOrgFormValid &&
        isOrgNameValid &&
        isLegalAddressValid &&
        isInnValid &&
        isOgrnValid &&
        isKppValid &&
        isResponsiblePersonNameValid &&
        isAuthorityGroundValid
      );
    } else {
      return (
        isSelectedOrgFormValid &&
        isOrgNameValid &&
        isLegalAddressValid &&
        isInnValid &&
        isOgrnipValid &&
        isResponsiblePersonNameValid &&
        isAuthorityGroundValid
      );
    }
  };

  return (
    <>
      <div className='profile-data__item profile-details'>
        <h2 className='profile-data__title'>Реквизиты организации</h2>
        <div className='profile-details__wrapper'>
          <Input
            name='orgName'
            validations={validations.orgName}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.info.orgName}
            label={text.orgName}
            disabled={!isOrganizationEdit || isSecondEdit}
          />
          <Input
            name='selectedOrgForm'
            type='select'
            options={orgForm}
            initialValue={selectedOrgForm2.value}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder='Выберите значение'
            label='Форма организации'
            disabled={!isOrganizationEdit || isSecondEdit}
          />
          <Input
            name='inn'
            validations={validations.mask}
            mask={
              selectedOrgForm2.value === OrganizationType.SOLO_ENTREPRENEUR
                ? '999999999999'
                : '9999999999'
            }
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.inn}
            label={text.inn}
            disabled={!isOrganizationEdit || isSecondEdit}
          />
          {selectedOrgForm2.value === OrganizationType.JURIDICAL_PERSON && (
            <Input
              name='kpp'
              validations={validations.kpp}
              mask='999999999'
              classNameInput='input-item'
              classNameValid='input-wrapper--valid'
              classNameError='input-wrapper--error'
              classNameLabel='input-wrapper'
              placeholder={placeholder.kpp}
              label={text.kpp}
              disabled={
                !isOrganizationEdit ||
                // || selectedOrgForm2.value === 'individual_entrepreneur'
                isSecondEdit
              }
            />
          )}
          {selectedOrgForm2.value === OrganizationType.JURIDICAL_PERSON && (
            <Input
              name='ogrn'
              validations={validations.ogrn}
              mask={'9999999999999'}
              classNameInput='input-item'
              classNameValid='input-wrapper--valid'
              classNameError='input-wrapper--error'
              classNameLabel='input-wrapper'
              placeholder={placeholder.ogrn}
              label={text.ogrn}
              disabled={!isOrganizationEdit || isSecondEdit}
            />
          )}
          {selectedOrgForm2.value === OrganizationType.SOLO_ENTREPRENEUR && (
            <Input
              name='ogrnip'
              validations={validations.ogrnip}
              mask={'999999999999999'}
              classNameInput='input-item'
              classNameValid='input-wrapper--valid'
              classNameError='input-wrapper--error'
              classNameLabel='input-wrapper'
              placeholder={placeholder.ogrn}
              label={text.ogrnip}
              disabled={!isOrganizationEdit || isSecondEdit}
            />
          )}
          <Input
            name='responsiblePersonName'
            validations={validations.name}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.name}
            label={text.responsiblePersonName}
            disabled={!isOrganizationEdit}
          />
          <Input
            name='authorityGround'
            type='select'
            options={selectAuthorityGround}
            initialValue={authority.value}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder='Выберите значение'
            label={text.authorityGround}
            disabled={!isOrganizationEdit}
            rerenderInitialValue={true}
            updateOutside={true}
          />
          <Input
            name='legalAddress'
            validations={validations.legalAddress}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.legalAddress}
            label={text.legalAddress}
            disabled={!isOrganizationEdit || isSecondEdit}
          />
        </div>
        {!isFirstFilling && (
          <>
            {!isOrganizationEdit && (
              <div className='profile__buttons profile-buttons profile-buttons--info'>
                <button
                  type='button'
                  onClick={() => {
                    dispatch(setIsOrganizationEdit());
                  }}
                  disabled={profileEditing.isBankEdit}
                  className={`profile-data__button profile-data__button--${
                    profileEditing.isBankEdit ? 'disabled' : 'active'
                  }`}>
                  Редактировать
                </button>
              </div>
            )}
            {isOrganizationEdit && (
              <div className='profile__buttons profile-buttons'>
                <button
                  onClick={() => {
                    cancelAction();
                  }}
                  className='profile-data__button'
                  type='button'>
                  Отменить
                </button>
                <button
                  type='submit'
                  className={`profile-data__button profile-data__button--${
                    isOrganizationCreationValid() && formState.isDirty ? 'active' : 'disabled'
                  }`}
                  disabled={!isOrganizationCreationValid() || !formState.isDirty}>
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
export default OrgDataEdit;
