import { Button } from 'primereact/button';
import { FC } from 'react';

interface Props {
  confirm: () => void;
  close: () => void;
}

const WarningDialog: FC<Props> = ({ confirm, close }) => {
  return (
    <div className='profile-dialog__wrapper'>
      <span className='font-medium text-xl text-center'>Вы уверены?</span>
      <div className='text-center'>
        Все введенные изменения отобразятся в заказах со статусом
        <br />
        "Подтверждение заказа" и "Подписание документов"
      </div>
      <div className='profile-dialog__buttons'>
        <Button className='profile-dialog__button' label='Назад' onClick={close} />
        <Button className='profile-dialog__button profile-dialog__button--active' label='Подтвердить' onClick={confirm} />
      </div>
    </div>
  );
};

export default WarningDialog;
