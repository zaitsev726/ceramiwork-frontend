import { FC } from 'react';

import { useAppSelector, useAppDispatch } from 'store';

import { Dialog } from 'primereact/dialog';

import { CloseIcon } from 'assets/icons';

import { resetConfirmationModalActive } from 'store/ui/reducer';

export const ConfirmationModal: FC<{
  titleText?: string;
  buttonOkText?: string;
  buttonCancelText?: string;
}> = ({
  titleText = 'Сохранить изменения?',
  buttonOkText = 'Сохранить',
  buttonCancelText = 'Отменить'
}) => {
  const dispatch = useAppDispatch();
  const { isShowConfirmationModal, confirmationModalAction } = useAppSelector(state => state.ui);

  return (
    <div className='modal'>
      <Dialog
        visible={isShowConfirmationModal}
        onHide={() => dispatch(resetConfirmationModalActive())}
        header=''
        className='modal-edit-modal'>
        <CloseIcon
          className='modal-edit-modal__close'
          onClick={() => dispatch(resetConfirmationModalActive())}
        />
        <h2 className='modal-edit-modal__title'>{titleText}</h2>
        <div className='modal-edit-modal__buttons'>
          <button
            className='modal-edit-modal__button'
            onClick={() => dispatch(resetConfirmationModalActive())}>
            {buttonCancelText}
          </button>
          <button
            className='modal-edit-modal__button modal-edit-modal__button--active'
            onClick={() => {
              if (confirmationModalAction) {
                confirmationModalAction();
              }
              dispatch(resetConfirmationModalActive());
            }}>
            {buttonOkText}
          </button>
        </div>
      </Dialog>
    </div>
  );
};
