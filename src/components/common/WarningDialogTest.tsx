import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { FC, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  isVisible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  confirmLabel: string;
  declineLabel: string;
  confirmButtonClassName?: string;
  declineButtonClassName?: string;
  wrapperClassName?: string;
}

const WarningDialogTest: FC<Props> = ({
  children,
  isVisible,
  onClose,
  onConfirm,
  confirmLabel,
  declineLabel,
  declineButtonClassName,
  confirmButtonClassName,
  wrapperClassName
}) => {
  return (
    <Dialog
      onHide={() => {}}
      visible={isVisible}
      showHeader={false}
      className={`profile-dialog profile-referal__modal profile-referal-modal ${wrapperClassName}`}
      blockScroll={true}
    >
      <div className='referral-form__wrapper'>
        {children}
        <div className='referral-form__buttons'>
          <Button className={'referral-form__button'} label={declineLabel} onClick={onClose} />
          <Button className={'referral-form__button referral-form__button--active'} label={confirmLabel} onClick={onConfirm} />
        </div>
      </div>
    </Dialog>
  );
};

export default WarningDialogTest;
