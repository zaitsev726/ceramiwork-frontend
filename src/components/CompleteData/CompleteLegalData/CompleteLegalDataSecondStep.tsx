import staticData from 'common/static.json';
import InputTest from 'components/common/InputTest';
import { validations } from '../validations';
import {Input} from "../../common/Input/input";

const text = staticData.profile;
const placeholder = staticData.profile.placeholders;

const CompleteLegalDataSecondStep = () => {
  return (
    <div className='referral-form__wrapper'>
      <span className='referral-form__text'>{text.bankDetails}</span>
      <Input
          name='bankName'
          validations={validations.bankName}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper'
          placeholder={placeholder.bankName}
          label={text.bankName}
          // disabled={!!organizationPreview?.organization?.legalAddress}
      />
      <div className='referral-form__block'>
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
            // disabled={!!organizationPreview?.organization?.legalAddress}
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
            // disabled={!!organizationPreview?.organization?.legalAddress}
        />
      </div>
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
            // disabled={!!organizationPreview?.organization?.legalAddress}
        />
        <Input
            name='correspondentAccount'
            mask='30101999999999999999'
            validations={validations.mask}
            classNameInput='input-item'
            classNameValid='input-wrapper--valid'
            classNameError='input-wrapper--error'
            classNameLabel='input-wrapper'
            placeholder={placeholder.correspondentAccount}
            label={text.correspondentAccount}
            // disabled={!!organizationPreview?.organization?.legalAddress}
        />
    </div>
  );
};

export default CompleteLegalDataSecondStep;
