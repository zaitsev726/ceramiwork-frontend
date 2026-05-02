import React, { FC, useEffect, useState } from 'react';
import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { useAppDispatch, useAppSelector } from 'store';
import { Dialog } from 'primereact/dialog';
import { SliderDocuments, SliderPersonal, SliderReferal } from 'assets/icons';
import ChangePassword from './Inputs/ChangePassword';
import {
  clearStore,
  profileSlice,
  setDiadocCode,
  setIsBankEdit,
  setIsIndividualEdit,
  setIsOrganizationEdit
} from 'store/profile/reducer';
import { formatDate, FormatTo } from 'utils/formatDate';
import { AccountType, OrganizationType } from 'store/profile/types';
import { getUserNew, updateUserCommon } from 'store/auth/actions';
import {
  createBankDetails,
  createUserIndividual,
  createUserOrganization,
  getUserIndividual,
  getUserOrganization,
  updateBankDetails,
  updateUserIndividual,
  updateUserOrganization
} from 'store/profile/actions';
import { dropState } from 'store/auth/reducer';
import { REFRESH_TOKEN_STORAGE_KEY, TOKEN_STORAGE_KEY } from 'common/constants';
import { BankDetailsData, DetailsType, UpdateAuthUserPreviewData } from 'services/api/userApi';
import ProfileInfo from './ProfileInfo';
import ProfileEdit from './Inputs/ProfileEdit';
import OrgDataEdit from './Inputs/OrgDataEdit';
import { BackButton } from '../common/BackButton';
import BankDataEdit from './Inputs/BankDataEdit';
import IndividualDataEdit from './Inputs/IndividualDataEdit';
import { CreateIndividualUserData, UpdateIndividualUserData } from 'services/api/individualUserApi';
import {
  CreateOrganizationData,
  EntrepreneurPayload,
  JuridicalPayload,
  UpdateOrganizationData
} from 'services/api/organizationApi';
import { routesPath } from 'routes';
import { useNavigate } from 'react-router';
import WarningDialog from '../common/WarningDialog';
import SaveUserInfoModal from './Modals/SaveUserInfoModal';
import CancelUpdatingModal from './Modals/CancelUpdatingModal';
import SignModal from './Modals/SignModal';
import DiadocModal from './Modals/DiadocModal';
import { useSearchParams } from 'react-router-dom';
import { validations } from '../../helpers/validations';
import moment from 'moment/moment';

const Profile: FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [queryParams] = useSearchParams();
  const { setWarningDialog } = profileSlice.actions;
  const {
    accountDialog,
    individualUserPreview,
    organizationPreview,
    profileEditing,
    warningDialog,
    konturInfo
  } = useAppSelector(state => state.profile);
  const { authUserPreview } = useAppSelector(state => state.auth);
  const [isShowChangePassword, setIsShowChangePassword] = useState<boolean>(false);
  const [isOrgPage, setIsOrgPage] = useState<boolean>(false);
  const [isIndividualPage, setIsIndividualPage] = useState<boolean>(false);
  const [accountType, setAccountType] = useState<AccountType>(AccountType.uncertainUser);

  const [isSaveUserInfo, setIsSaveUserInfo] = useState<boolean>(false);
  const [isCancelUpdating, setIsCancelUpdating] = useState<boolean>(false);

  const [editUserData, setEditUserData] = useState<boolean>(false);
  const [isUpdateMode, setIsUpdateMode] = useState<boolean>(false);
  const [isIndividualMode, setIsIndividualMode] = useState<boolean>(false);
  const [isBankDataMode, setIsBankDataMode] = useState<boolean>(false);

  const [isShowSignConfirmation, setShowSignConfirmation] = useState<boolean>(false);
  const [isShowDiadocConfirmation, setShowDiadocConfirmation] = useState<boolean>(false);
  const [isShowSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const toggleIsShowChangePassword = () => {
    setIsShowChangePassword(!isShowChangePassword);
  };
  const toggleEditUserData = () => {
    setEditUserData(!editUserData);
  };
  const toggleIsOrgPage = () => {
    setAccountType(AccountType.legalUser);
    setIsOrgPage(!isOrgPage);
  };
  const toggleIsIndividualPage = () => {
    setAccountType(AccountType.individualUser);
    setIsIndividualPage(!isIndividualPage);
  };
  const toggleIsSaveUserInfo = () => {
    setIsSaveUserInfo(!isSaveUserInfo);
  };
  const toggleIsCancelUpdating = () => {
    setIsCancelUpdating(!isCancelUpdating);
  };
  const toggleIsShowSignConfirmation = () => {
    setShowSignConfirmation(!isShowSignConfirmation);
  };
  const toggleIsShowDiadocConfirmation = () => {
    setShowDiadocConfirmation(!isShowDiadocConfirmation);
  };

  const isFirstIndividualFilling = () => {
    return !individualUserPreview?.personal?.id;
  };

  const isFirstOrganizationFilling = () => {
    return !organizationPreview?.organization?.id;
  };

  const methods = useForm({
    mode: 'onChange'
  });

  const {
    formState: { isValid, isDirty, touchedFields },
    getValues
  } = methods;

  useEffect(() => {
    dispatch(clearStore());
    dispatch(getUserNew());
    dispatch(getUserIndividual());
    dispatch(getUserOrganization());
  }, []);

  useEffect(() => {
    let code = queryParams.get('code');
    if (!!code) {
      dispatch(setDiadocCode(code));
    }
  }, [queryParams.get('code')]);

  useEffect(() => {
    if (!!konturInfo.diadocCode) {
      setShowDiadocConfirmation(true);
    }
  }, [konturInfo.diadocCode]);

  const phoneNumber2String = (phone: string): string => {
    if (!phone) {
      return '';
    }
    return '+'
      .concat(phone.slice(0, 1))
      .concat('(')
      .concat(phone.slice(1, 4))
      .concat(')')
      .concat(phone.slice(4, 7))
      .concat('-')
      .concat(phone.slice(7, 9))
      .concat('-')
      .concat(phone.slice(9, 11));
  };

  let commonValues = {
    email: authUserPreview?.email || '',
    phoneNumber: phoneNumber2String(authUserPreview?.phoneNumber) || ''
  };

  let individualValues = {
    name: individualUserPreview?.personal?.name || '',
    passport:
      `${individualUserPreview?.personal?.passport?.series} ${individualUserPreview.personal?.passport?.number}` ||
      '',
    passportIssuedBy: individualUserPreview?.personal?.passport?.issuedBy || '',
    passportIssueDate:
      formatDate(individualUserPreview?.personal?.passport?.issueDate, FormatTo.client) || '',
    residenceAddress: individualUserPreview?.personal?.residenceAddress || '',
    dateOfBirth: formatDate(individualUserPreview?.personal?.dateOfBirth, FormatTo.client) || '',
    individualInn: individualUserPreview?.personal?.inn || '',
    iian: individualUserPreview?.personal?.iian || ''
  };

  let legalValues = {
    orgName: organizationPreview?.organization?.name || '',
    ogrn: organizationPreview?.organization?.payload?.ogrn || '',
    ogrnip: organizationPreview?.organization?.payload?.ogrnip || '',
    inn: organizationPreview?.organization?.inn || '',
    kpp: organizationPreview?.organization?.payload?.kpp || '',
    responsiblePersonName: organizationPreview?.organization?.responsiblePerson?.name || '',
    authorityGround: organizationPreview?.organization?.responsiblePerson?.authorityGround || '',
    legalAddress: organizationPreview?.organization?.legalAddress || '',
    selectedOrgForm: organizationPreview?.organization?.payload?.organizationType || ''
  };

  let bankValues = {
    bankName:
      accountType === AccountType.legalUser
        ? organizationPreview?.bankAccountDetails?.bankName || ''
        : individualUserPreview?.bankAccountDetails?.bankName || '',
    bankAccount:
      accountType === AccountType.legalUser
        ? organizationPreview?.bankAccountDetails?.bankAccount || ''
        : individualUserPreview?.bankAccountDetails?.bankAccount || '',
    correspondentAccount:
      accountType === AccountType.legalUser
        ? organizationPreview?.bankAccountDetails?.correspondentAccount || ''
        : individualUserPreview?.bankAccountDetails?.correspondentAccount || '',
    bic:
      accountType === AccountType.legalUser
        ? organizationPreview?.bankAccountDetails?.bic || ''
        : individualUserPreview?.bankAccountDetails?.bic || '',
    bankInn:
      accountType === AccountType.legalUser
        ? organizationPreview?.bankAccountDetails?.inn || ''
        : individualUserPreview?.bankAccountDetails?.inn || ''
  };

  useEffect(() => {
    switch (accountType) {
      case AccountType.individualUser:
        methods.reset({ ...commonValues, ...individualValues, ...legalValues, ...bankValues });
        break;
      case AccountType.legalUser:
        methods.reset({ ...commonValues, ...legalValues, ...bankValues });
        break;
      case AccountType.uncertainUser:
        methods.reset({ ...commonValues, ...individualValues, ...legalValues, ...bankValues });
        break;
      default:
        break;
    }
    methods.trigger();
  }, [accountDialog, authUserPreview, individualUserPreview, organizationPreview, accountType]);

  useEffect(() => {
    methods.resetField('bankName');
  }, [accountType]);

  const updateUserData = () => {
    const updateAuthUserPreviewData: UpdateAuthUserPreviewData = {
      email: methods.getValues('email') || null,
      phoneNumber: methods.getValues('phoneNumber').replace(/\D+/g, '') || null
    };

    if (authUserPreview.id) {
      dispatch(
        updateUserCommon({
          data: updateAuthUserPreviewData
        })
      );
    }

    methods.reset();
    toggleEditUserData();
  };

  const updateIndividual = () => {
    const individualData: UpdateIndividualUserData = {
      name: getValues('name') || '',
      individualCustomerInn: getValues('individualInn') || '',
      individualCustomerIian: getValues('iian') || '',
      individualCustomerDateOfBirth: formatDate(getValues('dateOfBirth'), FormatTo.server) || '',
      individualCustomerResidenceAddress: getValues('residenceAddress') || '',
      passportSeries: (getValues('passport') && getValues('passport').split(' ')[0]) || null,
      passportNumber: (getValues('passport') && getValues('passport').split(' ')[1]) || null,
      passportIssueDate: formatDate(getValues('passportIssueDate'), FormatTo.server) || '',
      passportIssuedBy: getValues('passportIssuedBy') || ''
    };

    methods
      .trigger([
        'name',
        'individualInn',
        'iian',
        'dateOfBirth',
        'residenceAddress',
        'passport',
        'passportIssueDate',
        'passportIssuedBy'
      ])
      .then(valid => {
        if (valid) {
          dispatch(updateUserIndividual(individualData)).then(response => {
            dispatch(setIsIndividualEdit());
          });
        }
      });
  };

  const updateBankData = () => {
    const bankDetails: BankDetailsData = {
      detailsType: DetailsType[accountType],
      bankName: getValues('bankName') || '',
      bankAccount: getValues('bankAccount') || '',
      bankCorrespondentAccount: getValues('correspondentAccount') || '',
      bankInn: getValues('bankInn') || '',
      bankBic: getValues('bic') || ''
    };
    methods
      .trigger(['bankName', 'bankAccount', 'correspondentAccount', 'bankInn', 'bic'])
      .then(valid => {
        if (valid) {
          dispatch(updateBankDetails(bankDetails)).then(response => {
            dispatch(setIsBankEdit());
          });
        }
      });
  };

  const createBankData = (type: string) => {
    const bankDetails: BankDetailsData = {
      detailsType: type as DetailsType,
      bankName: getValues('bankName') || '',
      bankAccount: getValues('bankAccount') || '',
      bankCorrespondentAccount: getValues('correspondentAccount') || '',
      bankInn: getValues('bankInn') || '',
      bankBic: getValues('bic') || ''
    };
    methods
      .trigger(['bankName', 'bankAccount', 'correspondentAccount', 'bankInn', 'bic'])
      .then(valid => {
        if (valid) {
          dispatch(createBankDetails(bankDetails)).then(response => {
            dispatch(setIsBankEdit());
          });
        }
      });
  };

  const createIndividual = () => {
    const individualData: CreateIndividualUserData = {
      name: getValues('name') || '',
      individualCustomerInn: getValues('individualInn') || '',
      individualCustomerIian: getValues('iian') || '',
      individualCustomerDateOfBirth: formatDate(getValues('dateOfBirth'), FormatTo.server) || '',
      individualCustomerResidenceAddress: getValues('residenceAddress') || '',
      passportSeries: (getValues('passport') && getValues('passport').split(' ')[0]) || null,
      passportNumber: (getValues('passport') && getValues('passport').split(' ')[1]) || null,
      passportIssueDate: formatDate(getValues('passportIssueDate'), FormatTo.server) || '',
      passportIssuedBy: getValues('passportIssuedBy') || '',
      bankName: getValues('bankName') || '',
      bankAccount: getValues('bankAccount') || '',
      bankCorrespondentAccount: getValues('correspondentAccount') || '',
      bankInn: getValues('bankInn') || '',
      bankBic: getValues('bic') || ''
    };

    methods
      .trigger([
        'name',
        'individualInn',
        'iian',
        'dateOfBirth',
        'residenceAddress',
        'passport',
        'passportIssueDate',
        'passportIssuedBy'
      ])
      .then(valid => {
        if (valid) {
          dispatch(createUserIndividual(individualData)).then(response => {
            dispatch(setIsIndividualEdit());
            dispatch(setIsBankEdit());
          });
        }
      });
  };

  const updateOrganization = () => {
    const organizationData: UpdateOrganizationData = {
      responsiblePerson: {
        name: getValues('responsiblePersonName') || '',
        authorityGround: getValues('authorityGround') || ''
      }
    };

    methods.trigger(['responsiblePersonName', 'authorityGround']).then(valid => {
      if (valid) {
        dispatch(updateUserOrganization(organizationData)).then(response => {
          dispatch(setIsOrganizationEdit());
        });
      }
    });
  };

  const createOrganization = () => {
    let organizationPayload: JuridicalPayload | EntrepreneurPayload;

    if (getValues('selectedOrgForm') === OrganizationType.JURIDICAL_PERSON) {
      organizationPayload = {
        organizationType: getValues('selectedOrgForm'),
        ogrn: getValues('ogrn'),
        kpp: getValues('kpp')
      };
    } else {
      organizationPayload = {
        organizationType: getValues('selectedOrgForm'),
        ogrnip: getValues('ogrnip')
      };
    }

    const organizationData: CreateOrganizationData = {
      legalAddress: getValues('legalAddress') || '',
      name: getValues('orgName') || '',
      organizationInn: getValues('inn') || '',
      responsiblePerson: {
        name: getValues('responsiblePersonName') || '',
        authorityGround: getValues('authorityGround') || ''
      },
      bankAccount: getValues('bankAccount') || '',
      bankName: getValues('bankName') || '',
      bic: getValues('bic') || '',
      correspondentAccount: getValues('correspondentAccount') || '',
      inn: getValues('bankInn') || '',
      payload: organizationPayload
    };

    methods
      .trigger([
        'kpp',
        'legalAddress',
        'orgName',
        'ogrn',
        'ogrnip',
        'inn',
        'selectedOrgForm',
        'responsiblePersonName',
        'authorityGround'
      ])
      .then(valid => {
        if (valid) {
          dispatch(createUserOrganization(organizationData)).then(response => {
            dispatch(setIsOrganizationEdit());
            dispatch(setIsBankEdit());
          });
        }
      });
  };

  const handleWarning = (e: any, mode: string, type: string) => {
    e.preventDefault();

    if (mode === 'EDIT') {
      if (type === 'ORGANIZATION') {
        setIsUpdateMode(true);
        setIsIndividualMode(false);
        setIsBankDataMode(false);
      } else if (type === 'INDIVIDUAL') {
        setIsUpdateMode(true);
        setIsIndividualMode(true);
        setIsBankDataMode(false);
      } else if (type === 'BANK_DATA') {
        setIsUpdateMode(true);
        setIsIndividualMode(false);
        setIsBankDataMode(true);
      }
    } else if (mode === 'CREATE') {
      if (type === 'ORGANIZATION') {
        setIsUpdateMode(false);
        setIsIndividualMode(false);
        setIsBankDataMode(false);
      } else if (type === 'INDIVIDUAL') {
        setIsUpdateMode(false);
        setIsIndividualMode(true);
        setIsBankDataMode(false);
      } else if (type === 'BANK_DATA') {
        setIsUpdateMode(false);
        setIsIndividualMode(false);
        setIsBankDataMode(true);
      }
    }

    if (
      ((mode === 'CREATE' || mode === 'EDIT') &&
        (type === 'INDIVIDUAL' || type === 'ORGANIZATION')) ||
      isValid
    ) {
      dispatch(setWarningDialog());
    }
  };

  const confirmModal = () => {
    if (isBankDataMode) {
      if (isUpdateMode) {
        updateBankData();
      } else {
        if (isIndividualPage) {
          createBankData(DetailsType.INDIVIDUAL_USER);
        } else if (isOrgPage) {
          createBankData(DetailsType.LEGAL_ENTITY_USER);
        }
      }
    } else if (isIndividualMode) {
      if (isUpdateMode) {
        updateIndividual();
      } else {
        createIndividual();
      }
    } else {
      if (isUpdateMode) {
        updateOrganization();
      } else {
        createOrganization();
      }
    }

    dispatch(setWarningDialog());
  };

  const handleLogOut = async () => {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY);
    await dispatch(dropState());
    window.location.replace(window.location.origin);
  };

  const backIndividualButton = () => {
    toggleIsIndividualPage();
    if (isFirstIndividualFilling()) {
      dispatch(setIsIndividualEdit());
      dispatch(setIsBankEdit());
    } else {
      if (profileEditing.isIndividualEdit) {
        dispatch(setIsIndividualEdit());
      }
      if (profileEditing.isBankEdit) {
        dispatch(setIsBankEdit());
      }
    }
    methods.reset();
  };

  const backOrganizationButton = () => {
    toggleIsOrgPage();
    if (isFirstOrganizationFilling()) {
      dispatch(setIsOrganizationEdit());
      dispatch(setIsBankEdit());
    } else {
      if (profileEditing.isOrganizationEdit) {
        dispatch(setIsOrganizationEdit());
      }
      if (profileEditing.isBankEdit) {
        dispatch(setIsBankEdit());
      }
    }
    methods.reset();
  };

  const sliderList = [
    {
      label: 'Общая информация',
      value: 'Общая информация',
      element: <SliderPersonal />
    },
    {
      label: 'Документы',
      value: 'Документы',
      element: <SliderDocuments />
    },
    {
      label: 'Реферальная программа',
      value: 'Реферальная программа',
      element: <SliderReferal />
    }
  ];

  const sliderNavigation = (value: string) => {
    switch (value) {
      case 'Личные данные':
        navigate(routesPath.profile);
        break;
      case 'Документы':
        navigate(routesPath.userDocuments);
        break;
      case 'Реферальная программа':
        navigate(routesPath.referral);
        break;
      default:
        break;
    }
  };

  const individualValuesWatch = useWatch({
    control: methods?.control,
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

  const orgValuesWatch = useWatch({
    control: methods?.control,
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
    <div className='profile'>
      <div className='profile__wrapper '>
        {isOrgPage || isIndividualPage ? (
          <>
            <div className='profile__header profile-header profile-header--data'>
              <BackButton
                backAction={() => {
                  if (isOrgPage) {
                    backOrganizationButton();
                  }
                  if (isIndividualPage) {
                    backIndividualButton();
                  }
                }}
              />
              <h1 className='profile-header__title title font-bold text-4xl text-black'>
                {isOrgPage ? 'Данные организации' : isIndividualPage ? 'Личные данные' : ''}
              </h1>
            </div>
          </>
        ) : (
          <>
            <div className='profile__header profile-header'>
              <h1 className='profile-header__title title font-bold text-4xl text-black'>
                Личный кабинет
              </h1>
            </div>

            {/*<Slider*/}
            {/*  sliderAction={value => {*/}
            {/*    sliderNavigation(value);*/}
            {/*  }}*/}
            {/*  slides={sliderList}*/}
            {/*  customClass={'profile'}*/}
            {/*  initialValue={0}*/}
            {/*/>*/}

            <Dialog
              blockScroll={true}
              draggable={false}
              visible={isShowChangePassword}
              onHide={() => toggleIsShowChangePassword()}
              header='Сменить пароль'
              className='password-modal'>
              <ChangePassword toggle={toggleIsShowChangePassword} />
            </Dialog>

            <Dialog
              blockScroll={true}
              draggable={false}
              showHeader={false}
              className='profile-dialog'
              visible={isSaveUserInfo}
              onHide={() => {
                setIsSaveUserInfo(false);
              }}>
              <SaveUserInfoModal
                confirm={() => {
                  updateUserData();
                  setIsSaveUserInfo(false);
                }}
                close={() => {
                  toggleIsSaveUserInfo();
                }}
              />
            </Dialog>
            <Dialog
              blockScroll={true}
              draggable={false}
              showHeader={false}
              className='profile-dialog'
              visible={isCancelUpdating}
              onHide={() => {
                setIsCancelUpdating(false);
              }}>
              <CancelUpdatingModal
                confirm={() => {
                  methods.reset();
                  toggleEditUserData();
                  setIsCancelUpdating(false);
                }}
                close={() => {
                  toggleIsCancelUpdating();
                }}
              />
            </Dialog>
            <Dialog
              blockScroll={true}
              draggable={false}
              visible={isShowSignConfirmation}
              onHide={() => setShowSignConfirmation(false)}>
              <SignModal close={() => setShowSignConfirmation(false)} />
            </Dialog>
            {organizationPreview?.organization?.id && (
              <Dialog
                blockScroll={true}
                draggable={false}
                visible={isShowDiadocConfirmation}
                onHide={() => setShowDiadocConfirmation(false)}>
                <DiadocModal
                  close={() => setShowDiadocConfirmation(false)}
                  code={konturInfo.diadocCode}
                />
              </Dialog>
            )}
          </>
        )}

        {(isIndividualPage || isOrgPage) && (
          <Dialog
            blockScroll={true}
            draggable={false}
            showHeader={false}
            visible={warningDialog}
            onHide={() => {}}
            className='profile-dialog'>
            <WarningDialog
              confirm={() => {
                confirmModal();
              }}
              close={() => {
                dispatch(setWarningDialog());
              }}
            />
          </Dialog>
        )}

        <FormProvider {...methods}>
          {!isOrgPage && !isIndividualPage && (
            <form className='profile__main profile-main'>
              <div className='profile-main__photo profile-photo'>
                <img className='profile-photo__img' src='images/uncertain.png' alt='photo' />
              </div>

              <div className='profile-main__info profile-info'>
                {!editUserData ? (
                  <ProfileInfo
                    toggle={toggleIsShowChangePassword}
                    orgPage={toggleIsOrgPage}
                    individualPage={toggleIsIndividualPage}
                    toggleShowSignConfirmation={toggleIsShowSignConfirmation}
                    toggleIsShowDiadocConfirmation={toggleIsShowDiadocConfirmation}></ProfileInfo>
                ) : (
                  <ProfileEdit />
                )}
              </div>
            </form>
          )}
          {isOrgPage && (
            <>
              <form
                className='profile__data profile-data'
                onSubmit={e => {
                  e.preventDefault();
                  handleWarning(e, 'EDIT', 'ORGANIZATION');
                }}>
                <OrgDataEdit
                  isFirstFilling={isFirstOrganizationFilling()}
                  cancelAction={() => {
                    dispatch(getUserOrganization());
                    methods.reset();
                    dispatch(setIsOrganizationEdit());
                  }}
                />
              </form>

              <form
                className='profile__data profile-data'
                onSubmit={e => {
                  e.preventDefault();
                  if (organizationPreview?.bankAccountDetails?.id) {
                    handleWarning(e, 'EDIT', 'BANK_DATA');
                  } else {
                    handleWarning(e, 'CREATE', 'BANK_DATA');
                  }
                }}>
                <BankDataEdit isFirstFilling={isFirstOrganizationFilling()} />
              </form>
              {isFirstOrganizationFilling() && (
                <div className='profile-data__buttons'>
                  <button
                    type='button'
                    onClick={e => {
                      backOrganizationButton();
                    }}
                    className='profile-data__button'>
                    Отменить
                  </button>
                  <button
                    onClick={e => {
                      e.preventDefault();
                      handleWarning(e, 'CREATE', 'ORGANIZATION');
                    }}
                    className={`profile-data__button profile-data__button--${
                      isOrganizationCreationValid() ? 'active' : 'disabled'
                    }`}
                    disabled={!isOrganizationCreationValid()}>
                    Сохранить
                  </button>
                </div>
              )}
            </>
          )}
          {isIndividualPage && (
            <>
              <form
                className='profile__data profile-data'
                onSubmit={e => {
                  e.preventDefault();
                  handleWarning(e, 'EDIT', 'INDIVIDUAL');
                }}>
                <IndividualDataEdit isFirstFilling={isFirstIndividualFilling()} />
              </form>

              <form
                className='profile__data profile-data'
                onSubmit={e => {
                  e.preventDefault();
                  if (individualUserPreview?.bankAccountDetails?.id) {
                    handleWarning(e, 'EDIT', 'BANK_DATA');
                  } else {
                    handleWarning(e, 'CREATE', 'BANK_DATA');
                  }
                }}>
                <BankDataEdit
                  isFirstFilling={isFirstIndividualFilling()}
                  isIndividualFilling={isIndividualPage}
                />
              </form>
              {isFirstIndividualFilling() && (
                <div className='profile-data__buttons'>
                  <button onClick={backIndividualButton} className='profile-data__button'>
                    Отменить
                  </button>
                  <button
                    onClick={e => {
                      e.preventDefault();
                      handleWarning(e, 'CREATE', 'INDIVIDUAL');
                    }}
                    className={`profile-data__button profile-data__button--${
                      isIndividualCreationValid() ? 'active' : 'disabled'
                    }`}
                    disabled={!isIndividualCreationValid()}>
                    Сохранить
                  </button>
                </div>
              )}
            </>
          )}
        </FormProvider>

        {!isOrgPage && !isIndividualPage && (
          <div className='profile__buttons profile-buttons'>
            <button
              className='profile-buttons__item'
              onClick={() => {
                if (editUserData) {
                  if (isDirty) {
                    setIsCancelUpdating(true);
                  } else {
                    toggleEditUserData();
                  }
                } else {
                  handleLogOut();
                }
              }}>
              {!editUserData ? 'Выйти' : 'Отменить'}
            </button>
            <button
              onClick={() => {
                if (editUserData) {
                  toggleIsSaveUserInfo();
                } else {
                  toggleEditUserData();
                }
              }}
              className={`profile-buttons__item profile-buttons__item--${
                !editUserData || (isValid && isDirty) ? 'active' : 'disabled'
              }`}
              disabled={editUserData && (!isValid || !isDirty)}>
              {!editUserData ? 'Редактировать' : 'Сохранить'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
