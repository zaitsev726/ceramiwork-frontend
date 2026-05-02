import { FC } from "react";
import { Button } from "primereact/button";

interface Props {
  confirm: () => void;
  close: () => void;
}

const SaveUserInfoModal: FC<Props> = ({ confirm, close }) => {
  return (
    <div className='profile-dialog__wrapper'>
      <span className='font-medium text-xl text-center'>Сохранить изменения?</span>
      <div className='profile-dialog__buttons'>
        <Button className='profile-dialog__button' label='Отменить' onClick={close} />
        <Button className='profile-dialog__button profile-dialog__button--active' label='Сохранить' onClick={confirm} />
      </div>
    </div>
  );
};

export default SaveUserInfoModal;