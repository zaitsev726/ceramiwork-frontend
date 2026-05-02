import { Button } from 'primereact/button';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { FormProvider, useForm } from 'react-hook-form';
import { useMultiStepForm } from 'hooks/useMultiStepForm';
import CompleteIndividualDataFirstStep from './CompleteIndividualDataFirstStep';
import CompleteIndividualDataSecondStep from './CompleteIndividualDataSecondStep';
import { useAppDispatch, useAppSelector } from 'store';
import { FormatTo, formatDate } from 'utils/formatDate';
import staticData from 'common/static.json';
import WarningDialogTest from 'components/common/WarningDialogTest';
import CompleteDataFinish from '../CompleteDataFinish';
import { uiSlice } from 'store/ui/reducer';
import { createBankDetails, updateBankDetails, createUserIndividual, updateUserIndividual } from "../../../store/profile/actions";
import { AccountType } from "../../../store/profile/types";
import { ICreateIndividualUserData, IUpdateIndividualUserData } from "../../../services/api/individualUserApi";
import { BankDetailsData, DetailsType } from "../../../services/api/userApi";

const text = staticData.referral;
const buttons = staticData.buttons;
const notificationText = staticData.notifications.referral;

const CompleteIndividualData = ({setAccountType, closeModal}) => {
  const { individualUserPreview  } = useAppSelector(state => state.profile);
  const { id, authUserPreview } = useAppSelector(state => state.auth);
  const { bankDetails } = useAppSelector(state => state.referral)

  const { setNotification } = uiSlice.actions;
  const dispatch = useAppDispatch();
  const methods = useForm({ mode: 'all' });
  const {
    formState: { isDirty, isValid }
  } = methods;
  const { Step, next, back, isFirstStep, isLastStep } = useMultiStepForm(
      [CompleteIndividualDataFirstStep, CompleteIndividualDataSecondStep]);

  const navigate = useNavigate();

  const notification = {
    id: Math.random(),
    header: notificationText.header,
    message: notificationText.message,
    type: 'notification'
  };

  const onSubmit = (formData: any) => {
    const bankData: BankDetailsData = {
      detailsType: DetailsType[AccountType.individualUser],
      bankAccount: formData.bankAccount,
      bankCorrespondentAccount: formData.correspondentAccount,
      bankName: formData.bankName,
      bankBic: formData.bic,
      bankInn: formData.bankInn,
    };
    if (individualUserPreview?.bankAccountDetails?.id) {
      dispatch(updateBankDetails(bankData))
    } else {
      dispatch(createBankDetails(bankData));
    }
    setDialog(false);
    closeModal();
    // navigate('/profile');
    dispatch(setNotification(notification));
  };

  const handleFinish = (e: any) => {
    e.preventDefault();
  };

  const handleBack = (e: any) => {
    e.preventDefault();
    if (isFirstStep){
      setAccountType(AccountType.uncertainUser)
    } else {
      back();
    }
  };

  const handleWarning = (formData: any) => {
    let individualData: ICreateIndividualUserData | IUpdateIndividualUserData;

    if (individualUserPreview?.personal?.id) {
      individualData = {
        name: formData.name || null,
        individualCustomerDateOfBirth: (formData.dateOfBirth &&
            formatDate(formData.dateOfBirth, FormatTo.server)) || null,
        passportSeries: (formData.passport && formData.passport.split(' ')[0]) || null,
        passportNumber: (formData.passport && formData.passport.split(' ')[1]) || null,
        passportIssuedBy: formData.passportIssuedBy || null,
        passportIssueDate: (formData.passportIssueDate && formatDate(formData.passportIssueDate, FormatTo.server)) || null,
        individualCustomerResidenceAddress: formData.residenceAddress || null,
        individualCustomerIian: formData?.iian || '',
        individualCustomerInn: formData?.inn || '',
        region: individualUserPreview?.region || null,
      };
    } else {
      individualData = {
        name: formData.name || null,
        individualCustomerDateOfBirth: (formData.dateOfBirth &&
            formatDate(formData.dateOfBirth, FormatTo.server)) || null,
        passportSeries: (formData.passport && formData.passport.split(' ')[0]) || '',
        passportNumber: (formData.passport && formData.passport.split(' ')[1]) || '',
        passportIssuedBy: formData.passportIssuedBy || null,
        passportIssueDate: (formData.passportIssueDate && formatDate(formData.passportIssueDate, FormatTo.server)) || null,
        individualCustomerResidenceAddress: formData.residenceAddress || null,
        region: individualUserPreview?.region || null,
        individualCustomerIian: formData?.iian || '',
        individualCustomerInn: formData?.inn || '',
      };
    }

    if (isFirstStep) {
      if (isDirty) {
        if (individualUserPreview?.personal?.id) {
          dispatch(updateUserIndividual(individualData))
        }
        else {
          dispatch(createUserIndividual(individualData))
        }
      }
      next();
    }
    if (!isFirstStep && !isLastStep) {
      next();
    }
    if (isLastStep) {
      onSubmit(formData)
    }
  };

  const defaultValues = {
    name: individualUserPreview?.personal?.name || '',
    passport: `${individualUserPreview?.personal?.passport?.series} ${individualUserPreview?.personal?.passport?.number}` || '',
    passportIssuedBy: individualUserPreview?.personal?.passport?.issuedBy || '',
    passportIssueDate: formatDate(individualUserPreview?.personal?.passport?.issueDate, FormatTo.client) || '',
    iian: individualUserPreview?.personal?.iian || '',
    inn: individualUserPreview?.personal?.inn || '',
    dateOfBirth: (formatDate(individualUserPreview?.personal?.dateOfBirth, FormatTo.client)) || '',
    phoneNumber: authUserPreview.phoneNumber || '',
    residenceAddress: individualUserPreview?.personal?.residenceAddress || '',
    bankAccount: individualUserPreview?.bankAccountDetails?.bankAccount || '',
    correspondentAccount: individualUserPreview?.bankAccountDetails?.correspondentAccount || '',
    bankName: individualUserPreview?.bankAccountDetails?.bankName || '',
    bic: individualUserPreview?.bankAccountDetails?.bic || '',
    bankInn: individualUserPreview?.bankAccountDetails?.inn || '',
  };

  useEffect(() => {
    methods.reset({ ...defaultValues });
  }, [individualUserPreview, bankDetails]);

  const [dialog, setDialog] = useState(false);

  const isBlockBackButton = () => {
    if (isFirstStep) {
      return false;
    }

    return false;
  };

  return (
    <div className='referral-form'>
      <WarningDialogTest
        isVisible={false}
        onClose={() => {
          setDialog(false);
        }}
        onConfirm={methods.handleSubmit(onSubmit)}
        confirmLabel={buttons.save}
        declineLabel={buttons.back}
        declineButtonClassName={'button-white referral-form-button'}
        confirmButtonClassName={'button-green referral-form-button'}
        wrapperClassName='referral-form'
      >
        <CompleteDataFinish />
      </WarningDialogTest>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(handleWarning)}
          className='profile-referal-modal__wrapper'
        >
          <span className='referral-form__title'>{text.referral}</span>
          <Step />
          <div className='referral-form__buttons'>
            <Button
              className='referral-form__button referral-form-button'
              label='Назад'
              disabled={isFirstStep? false : isBlockBackButton()}
              onClick={handleBack}
            />
            <Button
              className={`referral-form__button referral-form-button ${!isValid ? 'referral-form__button--disabled' : 'referral-form__button--active'} `}
              disabled={!isValid}
              onClick={() => (isLastStep ? handleFinish : null)}
              label={isLastStep ? buttons.done : buttons.forward}
            />
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default CompleteIndividualData;
