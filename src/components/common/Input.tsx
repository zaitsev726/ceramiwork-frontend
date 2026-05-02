import React from 'react';
import { InputText } from 'primereact/inputtext';
import { InputMask } from 'primereact/inputmask';

type InputProps = {
  value: string;
  name?: string;
  classNameLabel?: string;
  classNameInput?: string;
  label?: string;
  placeholder?: string;
  mask?: string;
  onChange?: React.FormEvent<HTMLInputElement>;
  icon?: string;
};

const Input: React.FC<InputProps> = ({
  value,
  name,
  classNameLabel,
  classNameInput,
  label,
  placeholder,
  mask,
  onChange,
  icon
}) => {
  return (
    <div className='flex flex-column gap-2'>
      <label className={classNameLabel} htmlFor={name}>
        {label}
      </label>
      <span className='p-input-icon-right'>
        <i className={icon} />
        {mask ? (
          <InputMask
            name={name}
            onChange={onChange}
            value={value}
            className={classNameInput}
            placeholder={placeholder}
            mask={mask}
          />
        ) : (
          <InputText
            name={name}
            onChange={onChange}
            className={classNameInput}
            placeholder={placeholder}
          />
        )}
      </span>
    </div>
  );
};

export default Input;
