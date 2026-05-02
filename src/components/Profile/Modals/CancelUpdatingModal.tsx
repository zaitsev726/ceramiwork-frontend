import { FC } from "react";
import { Button } from "primereact/button";

interface Props {
  confirm: () => void;
  close: () => void;
}

const CancelUpdatingModal: FC<Props> = ({ confirm, close }) => {
  return (
    <div className='profile-dialog__wrapper'>
      <span className='font-medium text-xl text-center'>Выйти без сохранения?</span>
      <div className='text-center'>
        Все несохраненные изменения будут потеряны
      </div>
      <div className='profile-dialog__buttons'>
        <Button className='profile-dialog__button' label='Назад' onClick={close}/>
        <Button className='profile-dialog__button profile-dialog__button--active' label='Выйти'
          onClick={confirm}/>
      </div>
    </div>
  );
};

export default CancelUpdatingModal;