import { Controller, useController, useFormContext } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { InputMask } from 'primereact/inputmask';
import { Dropdown } from 'primereact/dropdown';
import { HideIcon, ShowIcon, ValidIcon, CloseIcon, Check } from 'assets/icons';
import ErrorTooltip from '../ErrorTooltip';
import { defaultMessage } from 'helpers/validations';
import { MultiSelect } from 'primereact/multiselect';
import { Calendar } from 'primereact/calendar';
import moment from 'moment';

interface Props {
  name: string;
  validations?: any;
  icon?: string;
  label?: string;
  placeholder?: string;
  type?: string;
  mask?: string;
  disabled?: boolean;
  classNameInput?: string;
  classNameLabel?: string;
  classNameError?: string;
  classNameValid?: string;
  isRequired?: boolean;
  tooltipType?: string;
  emptyMessageDropdown?: string;
  showClear?: boolean;
  initialValue?: any;
  isShowValidIcon?: boolean;
  options?: [];
  optionLabel?: string;
  optionValue?: string;
  customOnchange?: any;
  rerenderInitialValue?: boolean;
  multiselectFilter?: boolean;
  multiselectShowSelectAll?: boolean;
  multiselectFilterInputAutoFocus?: boolean;
  itemTemplate?: any;
  overflow?: string;
  customRules?: any;
}

export const Input: React.FC<Props> = ({
  icon,
  label,
  placeholder,
  type,
  name,
  mask,
  validations,
  disabled,
  classNameInput,
  classNameLabel,
  classNameError,
  classNameValid,
  isRequired = true,
  tooltipType = 'default',
  emptyMessageDropdown = '',
  showClear = false,
  initialValue = {},
  isShowValidIcon = true,
  options,
  optionLabel = 'name',
  optionValue = 'value',
  customOnchange = null,
  rerenderInitialValue = false,
  multiselectFilter = false,
  multiselectShowSelectAll = false,
  multiselectFilterInputAutoFocus = false,
  itemTemplate = null,
  overflow = 'Выбраны города:',
  customRules
}) => {
  const handleRules = () => {
    switch (isRequired) {
      case true:
        return {
          ...validations,
          required: { value: true, message: defaultMessage }
        };
      case false:
        return { ...validations, required: false };
      default:
        break;
    }
  };

  const {
    field,
    fieldState: { error, isDirty }
  } = useController({
    name,
    rules: handleRules(),
    // rules: {},
    defaultValue: ''
  });

  const { setValue, control } = useFormContext();
  const [dropdownValue, setDropdownValue] = useState(initialValue);

  useEffect(() => {
    if (rerenderInitialValue) {
      setDropdownValue(initialValue);
    }
  }, [initialValue]);

  const trimInput = () => {
    field.value && setValue(name, field.value.replace(/\s+/g, ' ').trim());
  };

  const [isVisible, setIsVisible] = useState(false);

  const [isShowTooltipHelp, setTooltipHelp] = useState(false);
  const handleShow = () => {
    setIsVisible(!isVisible);
  };

  const isFullyFilled = (value: string) => {
    const requiredLength = mask?.replace(/\D/g, '').length;
    const numbers = value.match(/\d/g);
    return numbers && numbers.length === requiredLength;
  };

  return (
    <label
      className={`${classNameLabel} ${
        error && classNameError
      } ${isDirty && !error && classNameValid}`}>
      {label}
      {type === 'password' ? (
        <div className='input-container'>
          <input
            {...field}
            className={`input input-password ${classNameInput}`}
            type={`${isVisible ? 'text' : 'password'}`}
            placeholder={placeholder}
            onBlur={trimInput}
            disabled={disabled}
          />
          <div className='input-password-icon'>
            {error && !disabled && <ErrorTooltip error={error} />}
            {isDirty && !error && !disabled && <ValidIcon />}
            {isVisible ? <HideIcon onClick={handleShow} /> : <ShowIcon onClick={handleShow} />}
          </div>
        </div>
      ) : (
        <div className={`input-container`}>
          {mask ? (
            <Controller
              name={name}
              control={control}
              rules={{
                ...handleRules(),
                validate: {
                  fullyFilled: value => isFullyFilled(value) || 'Поле заполнено не полностью'
                },
                ...customRules
              }}
              render={({ field }) => (
                <InputMask
                  disabled={disabled}
                  autoClear={false}
                  placeholder={placeholder}
                  className={`input ${classNameInput}`}
                  mask={mask}
                  value={field.value}
                  onChange={e => field.onChange(e.value)}
                />
              )}
            />
          ) : type === 'select' ? (
            <Dropdown
              {...field}
              options={options}
              optionLabel={optionLabel}
              optionValue={optionValue}
              disabled={disabled}
              value={dropdownValue}
              onChange={e => {
                field.onChange(e?.value);
                setDropdownValue(e?.value);
                if (customOnchange) {
                  customOnchange(e?.value);
                }
              }}
              className={`input ${classNameInput}`}
              placeholder={placeholder}
              showClear={showClear}
              emptyMessage={() => {
                return <>{emptyMessageDropdown}</>;
              }}
            />
          ) : type === 'multiselect' ? (
            <MultiSelect
              {...field}
              options={options}
              optionLabel={optionLabel}
              optionValue={optionValue}
              disabled={disabled}
              value={dropdownValue}
              onChange={e => {
                field.onChange(e.value);
                setDropdownValue(e.value);
                if (customOnchange) {
                  customOnchange(e?.value);
                }
              }}
              className={`input ${classNameInput}`}
              placeholder={placeholder}
              showClear={showClear}
              showSelectAll={multiselectShowSelectAll}
              filter={multiselectFilter}
              filterInputAutoFocus={multiselectFilterInputAutoFocus}
              panelClassName='profile-info-select'
              maxSelectedLabels={2}
              selectedItemsLabel={overflow}
              itemTemplate={itemTemplate}
            />
          ) : type === 'checkbox' ? (
            <>
              <input
                {...field}
                type='checkbox'
                checked={field.value}
                className={`input ${classNameInput}`}
                placeholder={placeholder}
                disabled={disabled}
              />
              <div className='input-container__checkbox'>
                <Check />
              </div>
            </>
          ) : (
            <>
              <input
                {...field}
                className={`input ${classNameInput}`}
                placeholder={placeholder}
                disabled={disabled}
                onBlur={trimInput}
              />
              {type === 'calendar' && (
                <Calendar
                  className='input-calendar'
                  onChange={e => {
                    setValue(name, moment(e.value).format('DD/MM/YYYY').replaceAll('/', '.'));
                    field.onChange(moment(e.value).format('DD/MM/YYYY').replaceAll('/', '.'));
                  }}
                />
              )}
            </>
          )}
          {error &&
            !disabled &&
            type !== 'multiselect' &&
            (tooltipType === 'default' ? (
              <ErrorTooltip error={error} iconClassName='input-validation-icon' />
            ) : (
              <>
                {isShowTooltipHelp && <div className='tooltip'>{error.message}</div>}
                <CloseIcon
                  className='tooltip-error-icon'
                  onMouseEnter={() => {
                    setTooltipHelp(true);
                  }}
                  onMouseLeave={() => {
                    setTooltipHelp(false);
                  }}
                />
              </>
            ))}
          {isDirty && !error && !disabled && isShowValidIcon && (
            <ValidIcon className='input-validation-icon' />
          )}
          <i className={icon} />
        </div>
      )}
    </label>
  );
};
