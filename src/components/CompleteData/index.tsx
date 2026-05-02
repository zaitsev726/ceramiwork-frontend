import {AccountType} from 'store/profile/types';
import CompleteIndividualData from './CompleteIndividualData';
import CompleteLegalData from './CompleteLegalData';
import {FC, useEffect, useState} from "react";

import AccountTypeSelection from "./AccountTypeSelection";
import { Dialog } from "primereact/dialog";
import { useAppSelector } from "../../store";
import { CloseIcon } from "assets/icons";
import { useNavigate } from "react-router-dom";
import { routesPath } from "routes";
import { Roles } from "store/auth/types";
import { useLocation } from "react-router";

const CompleteData: FC = ({closeModal}) => {
  const { state } = useLocation();
  const location = useLocation();
  const partnerCheck = state?.partnerCheck;
  const [currAccountType, setCurrAccountType] = useState<AccountType>(AccountType.uncertainUser)
  const { role, authUserPreview } = useAppSelector(state => state.auth);
  const [showDialog, setShowDialog] = useState<boolean>(true)
  const navigate = useNavigate();

  useEffect(()=>{
    if (!location.pathname.includes('profile')) {
      setCurrAccountType(AccountType.legalUser)
    }
  }, [])

  const handleType = () => {
    switch (currAccountType) {
      case AccountType.individualUser:
        return <CompleteIndividualData setAccountType={setCurrAccountType} closeModal={closeModal}/>;
      case AccountType.legalUser:
        return <CompleteLegalData setAccountType={setCurrAccountType} closeModal={closeModal}/>;
      default:
        return <AccountTypeSelection setAccountType={setCurrAccountType} closeModal={closeModal}/>
        break;
    }
  };

  return (
    <>
      <Dialog
          visible={showDialog}
          onHide={()=>{}}
          className='profile-referal__modal profile-referal-modal'
      >
        <CloseIcon className='modal-edit-modal__close' onClick={() => {
          setShowDialog(false)
          if (authUserPreview?.roles === Roles.PARTNER) {
            navigate(routesPath.profile)
          }
          else {
            closeModal()
          }
        }} />
        {handleType()}
      </Dialog>
    </>
  );
};

export default CompleteData;
