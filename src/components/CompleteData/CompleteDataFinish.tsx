import { FC } from 'react';

const CompleteDataFinish: FC = () => {
  return (
    <>
      <span className='referral-form__title'>Вы уверены?</span>
      <p className='referral-form__text'>
        Вы действительно хотите сохранить <br /> введенные изменения?
      </p>
    </>
  );
};

export default CompleteDataFinish;
