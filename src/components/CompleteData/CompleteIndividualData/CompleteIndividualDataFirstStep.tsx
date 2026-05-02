import staticData from 'common/static.json';
import { validations } from '../validations';
import { Input } from "../../common/Input/input";
import InputTest from "../../common/InputTest";

const text = staticData.profile;
const placeholder = staticData.profile.placeholders;

const CompleteIndividualDataFirstStep: React.FC = () => {
  return (
    <div className='referral-form__wrapper'>

      <span className='referral-form__text'>Введите недостающие данные</span>
      <Input
          name='name'
          validations={validations.name}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.name}
          label={text.fullName}
          // disabled={!profileEditing.isIndividualEdit}
      />

      <Input
          name='dateOfBirth'
          mask={'99.99.9999'}
          validations={validations.mask}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          label={text.date}
          placeholder={placeholder.dateOfBirth}
          // disabled={!profileEditing.isIndividualEdit}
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
          // disabled={!profileEditing.isIndividualEdit}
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
          // disabled={!profileEditing.isIndividualEdit}
      />
      <Input
          name='passportIssueDate'
          mask={'99.99.9999'}
          validations={validations.mask}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.passportIssueDate}
          label={text.passportIssueDate}
          // disabled={!profileEditing.isIndividualEdit}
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
          // disabled={!profileEditing.isIndividualEdit}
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
          // disabled={!profileEditing.isIndividualEdit}
      />
      <Input
          name='inn'
          mask='999999999999'
          validations={validations.mask}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.inn}
          label={text.inn}
          // disabled={!profileEditing.isIndividualEdit}
      />
    </div>
  );
};

export default CompleteIndividualDataFirstStep;
