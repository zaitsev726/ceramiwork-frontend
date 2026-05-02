import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router';
import { Button } from 'primereact/button';
import { useMultiStepForm } from 'hooks/useMultiStepForm';
import CompleteLegalDataFirstStep from './CompleteLegalDataFirstStep';
import CompleteLegalDataSecondStep from './CompleteLegalDataSecondStep';
import staticData from 'common/static.json';
import { useAppDispatch, useAppSelector } from 'store';
import { useEffect, useState } from 'react';
import WarningDialogTest from 'components/common/WarningDialogTest';
import CompleteDataFinish from '../CompleteDataFinish';
import { uiSlice } from 'store/ui/reducer';
import { routesPath } from 'routes';
import { checkNullProperties } from 'helpers/services';
import {
  createBankDetails,
  createUserOrganization,
  updateBankDetails,
  updateUserOrganization
} from "../../../store/profile/actions";

import { AccountType } from "store/profile/types";
import { CreateOrganizationData, UpdateOrganizationData } from "services/api/organizationApi";
import { BankDetailsData, DetailsType } from "services/api/userApi";
import { PartnerType } from "services/api/partnersApi";
import { Roles } from "store/auth/types";

const text = staticData;
const buttons = staticData.buttons;
const notificationText = staticData.notifications.referral;

const CompleteLegalData = ({setAccountType, closeModal}) => {
  const { state } = useLocation();
  const location = useLocation();
  const partnerCheck = state?.partnerCheck;
  const { organizationPreview } = useAppSelector(state => state.profile);
  const { id, authUserPreview, role } = useAppSelector(state => state.auth);
  const { setNotification } = uiSlice.actions;
  const { bankDetails } = useAppSelector(state => state.referral)

  const dispatch = useAppDispatch();
  const methods = useForm({ mode: 'onChange' });
  const {
    formState: { isDirty, isValid }
  } = methods;
  const { Step, next, back, isFirstStep, isLastStep } = useMultiStepForm(
    [CompleteLegalDataFirstStep, CompleteLegalDataSecondStep],
    0
  );
  const navigate = useNavigate();

  const organizationInfoFilled = !(checkNullProperties(organizationPreview)
      || checkNullProperties(organizationPreview?.organization)
      || checkNullProperties(organizationPreview?.organization?.responsiblePerson)
      || checkNullProperties(organizationPreview?.bankAccountDetails))
      || checkNullProperties(organizationPreview?.organization?.payload)

  const isPartnersVersion = !location.pathname.includes('profile')

  useEffect(()=>{
    if (isPartnersVersion && organizationInfoFilled) {
      navigate(routesPath.projects);
    }
  }, [organizationInfoFilled])

  const notification = {
    id: Math.random(),
    header: notificationText.header,
    message: notificationText.message,
    type: 'notification'
  };

  const onSubmit = (formData: any) => {
    const bankData : BankDetailsData = {
      detailsType: DetailsType[AccountType.legalUser],
      bankAccount: formData.bankAccount,
      bankCorrespondentAccount: formData.correspondentAccount,
      bankName: formData.bankName,
      bankBic: formData.bic,
      bankInn: formData.bankInn,
    };

    if (organizationPreview?.bankAccountDetails?.id) {
      dispatch(updateBankDetails(bankData))
    } else {
      dispatch(createBankDetails(bankData));
    }

    setDialog(false);

    if (!isPartnersVersion) {
      dispatch(setNotification(notification));
      closeModal()
    } else {
      navigate('/profile');
    }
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
      methods.reset()
    }
  };

  const handleWarning = (formData: any) => {
    let organizationData : CreateOrganizationData | UpdateOrganizationData ;

    organizationData = {
      regions: organizationPreview?.regions || [],
      // organizationForm: formData?.organizationForm || null,
      name: formData.orgName || null,
      legalAddress: formData.legalAddress || null,
      organizationInn: formData.inn || null,
      kpp: formData.kpp || null,
      ogrn: formData.ogrn || null,
      responsiblePerson: {
        name: formData.responsiblePersonName || null,
        authorityGround: formData.authorityGround ? formData.authorityGround : null
      },
    }

    if (isFirstStep) {
      if (isDirty) {
        if (organizationPreview?.organization?.id) {
          dispatch(updateUserOrganization(organizationData))
        } else {
          dispatch(createUserOrganization(organizationData));
        }
      }
      next();
    }

    next();
    if (isLastStep) {
      // setDialog(true);
      onSubmit(formData)
    }
  };

  const defaultValues = {
    orgName: organizationPreview?.organization?.name,
    inn: organizationPreview?.organization?.inn,
    responsiblePersonName: organizationPreview?.organization?.responsiblePerson?.name,
    authorityGround: organizationPreview?.organization?.responsiblePerson?.authorityGround || '',
    legalAddress: organizationPreview?.organization?.legalAddress,
    selectedOrgForm: organizationPreview?.organization?.payload?.organizationType,
    kpp: organizationPreview?.organization?.payload?.kpp,
    ogrn: organizationPreview?.organization?.payload?.ogrn,
    ogrnip: organizationPreview?.organization?.payload?.ogrnip,

    bankAccount: organizationPreview?.bankAccountDetails?.bankAccount || '',
    correspondentAccount: organizationPreview?.bankAccountDetails?.correspondentAccount || '',
    bankName: organizationPreview?.bankAccountDetails?.bankName || '',
    bic: organizationPreview?.bankAccountDetails?.bic || '',
    bankInn: organizationPreview?.bankAccountDetails?.inn || '',
  };

  useEffect(() => {
    methods.reset({ ...defaultValues });
  }, [organizationPreview, bankDetails]);

  const [dialog, setDialog] = useState(false);

  const isBlockBackButton = () => {
    if (isPartnersVersion && isFirstStep) {
      return true;
    }
    if (isPartnersVersion && isLastStep) {
      return false;
    }
    if (partnerCheck) {
      return true;
    }
    if (isFirstStep) {
      return false;
    }

    return false;
  };

  return (
    <div className='referral-form '>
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
          className='profile-referal-modal__wrapper'
          onSubmit={methods.handleSubmit(handleWarning)}
        >
          <span className='referral-form__title'>
            {!partnerCheck && text.referral.referral}
            {partnerCheck && 'Заполните или проверьте банковские реквизиты'}
          </span>
          {<Step />}
          <div className='referral-form__buttons'>
            <Button
              className={`referral-form__button referral-form-button ${isPartnersVersion && isFirstStep ? 'referral-form__button--disabled' : 'referral-form__button--active'} `}
              label='Назад'
              disabled={(isFirstStep && !isPartnersVersion) ? false : isBlockBackButton()}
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

export default CompleteLegalData;
