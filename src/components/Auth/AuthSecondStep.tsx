import { useState } from 'react';
import { Button } from 'primereact/button';

import { isLegalUser, isIndividualUser } from './types';

export const AuthSecondStep = props => {
  const [type, setType] = useState('');

  const selectLegalUser = () => {
    setType(isLegalUser);
  };
  const selectIndividualUser = () => {
    setType(isIndividualUser);
  };

  const handleSubmit = () => {
    props.next(type);
  };

  return (
    <div className='p-d-flex p-jc-center p-mt-2 w-8 auth-form'>
      <div className='flex justify-content-center flex-wrap gap-2 auth-form-title'>
        <span>Заполнение данных</span>
      </div>
      <div className='p-d-flex p-jc-center gap-2'>
        <div className='flex justify-content-center flex-wrap align-items-stretch flex-wrap auth-form-description'>
          <span>Выберите тип аккаунта</span>
        </div>
        <div className='flex justify-content-around flex-wrap align-items-stretch flex-wrap'>
          <Button
            className='auth-form-select-button flex align-items-center justify-content-center'
            label='Физ. лицо'
            onClick={selectLegalUser}
          />
          <Button
            className='auth-form-select-button flex align-items-center justify-content-center'
            label='Юр. лицо/ИП'
            onClick={selectIndividualUser}
          />
        </div>
      </div>
      <div className='flex justify-content-center flex-wrap align-items-stretch flex-wrap'>
        <Button
          className='auth-form-next-button flex align-items-center justify-content-center'
          label='Продолжить'
          onClick={handleSubmit}
        />
      </div>
    </div>
  );
};
