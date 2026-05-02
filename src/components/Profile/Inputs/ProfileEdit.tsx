import { FC } from "react";
import { Input } from "components/common/Input/input";
import { validations } from "helpers/validations";

const ProfileEdit: FC = () => {
  return (
    <>
      <div className='profile-info__item profile-info-data'>
        <Input
          name='email'
          validations={validations.email}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper profile-main__input'
          placeholder='mail@mail.ru'
          label='Почта'
        />
        <Input
          name='phoneNumber'
          validations={''}
          classNameInput='input-item'
          classNameValid='input-wrapper--valid'
          classNameError='input-wrapper--error'
          classNameLabel='input-wrapper profile-main__input'
          label='Номер телефона'
          mask={'+7(999)999-99-99'}
        />
      </div>
      <div className='profile-info__item'>
        <span className='profile-info__text'>Пароль:</span>
        <div className='profile-info__link profile-info__link--disabled'>Редактировать</div>
      </div>
    </>
  );
}
export default ProfileEdit;
