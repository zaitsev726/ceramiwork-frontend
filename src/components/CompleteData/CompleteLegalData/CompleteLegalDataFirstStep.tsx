import staticData from 'common/static.json';
import { validations } from 'helpers/validations';
import { useAppSelector } from 'store';
import { useController } from "react-hook-form";
import { useEffect, useState } from "react";
import { Input } from "components/common/Input/input";
import { AuthorityGround, OrganizationType } from "store/profile/types";

const placeholder = staticData.partnersRequest.placeholders;
const text = staticData.profile;

const orgForm = [
  {
    name: 'Юридическое лицо',
    value: OrganizationType.JURIDICAL_PERSON,
  },
  {
    name: 'Индивидуальный предприниматель',
    value: OrganizationType.SOLO_ENTREPRENEUR,
  },
];

const authorityGround = [
  {
    name: 'Устав',
    value: AuthorityGround.ARTICLES_OF_ASSOCIATION,
  },
  {
    name: 'Доверенность',
    value: AuthorityGround.POWER_OF_ATTORNEY,
  },
];

const entrepreneurAuthorityGround = [
  {
    name: 'ОГРНИП',
    value: AuthorityGround.OGRNIP,
  },
  {
    name: 'Доверенность',
    value: AuthorityGround.POWER_OF_ATTORNEY,
  },
];

const CompleteLegalDataFirstStep = () => {
  const { organizationPreview } = useAppSelector((state) => state.profile);

  const { field: authority } = useController({ name: 'authorityGround' });
  const { field: selectedOrgForm2 } = useController({ name: 'selectedOrgForm' });

  const [selectAuthorityGround, setSelectAuthorityGround] = useState(authorityGround);

  useEffect(() => {
    if (selectedOrgForm2.value === OrganizationType.SOLO_ENTREPRENEUR) {
      setSelectAuthorityGround(entrepreneurAuthorityGround);
    } else {
      setSelectAuthorityGround(authorityGround);
    }
  }, [selectedOrgForm2.value]);

  return (
    <div className='referral-form__wrapper'>
      <span className='referral-form__text'>{text.orgData}</span>
      <Input
        name='orgName'
        validations={validations.orgName}
        classNameInput='input-item'
        classNameValid='input-wrapper--valid'
        classNameError='input-wrapper--error'
        classNameLabel='input-wrapper'
        placeholder={placeholder.orgName}
        label={text.legalName}
        disabled={!!organizationPreview?.organization?.name}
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
        placeholder='ИП'
        label='Форма организации'
        rerenderInitialValue={true}
        disabled={!!organizationPreview?.organization?.payload?.organizationType}
      />
      {selectedOrgForm2.value === OrganizationType.SOLO_ENTREPRENEUR && (
        <Input
          name='inn'
          validations={validations.mask}
          mask={'9999999999'}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.inn}
          label={text.inn}
          disabled={!!organizationPreview?.organization?.inn}
        />
      )}
      {selectedOrgForm2.value === OrganizationType.JURIDICAL_PERSON && (
        <div className='referral-form__block'>
          <Input
            name='inn'
            validations={validations.mask}
            mask={'9999999999'}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.inn}
            label={text.inn}
            disabled={!!organizationPreview?.organization?.inn}
          />
          <Input
            name='kpp'
            validations={validations.kpp}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.kpp}
            label={text.kpp}
            disabled={!!organizationPreview?.organization?.inn}
          />
        </div>
      )}
      {selectedOrgForm2.value === OrganizationType.SOLO_ENTREPRENEUR && (
        <Input
          name='ogrnip'
          validations={validations.ogrn}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.ogrnip}
          label={text.ogrnip}
          disabled={!!organizationPreview?.organization?.payload?.ogrnip}
        />
      )}
      {selectedOrgForm2.value === OrganizationType.JURIDICAL_PERSON && (
          <Input
              name='ogrn'
              validations={validations.ogrn}
              classNameInput='input-item'
              classNameValid='input-wrapper--valid'
              classNameError='input-wrapper--error'
              classNameLabel='input-wrapper'
              placeholder={placeholder.ogrn}
              label={text.ogrn}
              disabled={!!organizationPreview?.organization?.payload?.ogrn}
          />
      )}
      <Input
        name='legalAddress'
        validations={validations.legalAddress}
        classNameInput='input-item'
        classNameValid='input-wrapper--valid'
        classNameError='input-wrapper--error'
        classNameLabel='input-wrapper'
        placeholder={placeholder.legalAdress}
        label={text.legalAddress}
        disabled={!!organizationPreview?.organization?.legalAddress}
      />
      <Input
        name='responsiblePersonName'
        validations={validations.name}
        classNameInput='input-item'
        classNameValid='input-wrapper--valid'
        classNameError='input-wrapper--error'
        classNameLabel='input-wrapper'
        placeholder={'Иванов Иван Иванович'}
        label={'ФИО ответственного лица'}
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
        placeholder='Устав'
        label={text.authorityGround}
        rerenderInitialValue={true}
      />
    </div>
  );
};

export default CompleteLegalDataFirstStep;
