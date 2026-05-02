import { FC } from 'react';
import { defaultMessage } from '../../../helpers/validations';
import { Calendar as DefaultCalendar } from 'primereact/calendar';
import { useController } from 'react-hook-form';
import { addLocale } from 'primereact/api';
import { useEffect, useState } from 'react';
import ErrorTooltip from '../ErrorTooltip';
import { CalendarIcon, CloseIcon, CrossIcon } from '../../../assets/icons';
import moment from 'moment';

interface Props {
  name?: string;
  value?: (Date | string | null)[] | Date | string | null;
  label?: string;
  dateFormat?: string;
  minDate?: Date;
  maxDate?: Date;
  selectionMode: 'single' | 'range' | 'multiple';
  showButtonBar?: boolean;
  showIcon?: boolean;
  view?: 'date' | 'month' | 'year';
  dateTemplate?: any;
  inline?: boolean;
  showWeek?: boolean;
  disabled?: boolean;
  validations?: any;
  classNameCalendar?: string;
  classNameLabel?: string;
  classNameError?: string;
  classNameValid?: string;
  isRequired?: boolean;
  tooltipType?: string;
  setter?: any;
  action?: (params: any) => void;
  outputType?: 'JavaInstant' | 'date' | 'yyyy-mm-dd' | undefined;
}

export const Calendar: FC<Props> = ({
  name,
  value = null,
  label,
  dateFormat = 'dd/mm/yy',
  minDate,
  maxDate,
  selectionMode = 'single', //multiple, range,
  showButtonBar,
  showIcon,
  view = 'date', //month, year,
  dateTemplate,
  inline,
  showWeek,
  disabled,
  validations,
  classNameCalendar,
  classNameLabel,
  classNameError,
  classNameValid,
  isRequired = true,
  tooltipType = 'default',
  setter,
  action,
  outputType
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

  addLocale('ru', {
    firstDayOfWeek: 0,
    dayNames: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
    dayNamesShort: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    dayNamesMin: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    monthNames: [
      'Январь',
      'Февраль',
      'Март',
      'Апрель',
      'Май',
      'Июнь',
      'Июль',
      'Август',
      'Сентябрь',
      'Октябрь',
      'Ноябрь',
      'Декабрь'
    ],
    monthNamesShort: [
      'Янв',
      'Фев',
      'Мар',
      'Апр',
      'Май',
      'Июн',
      'Июл',
      'Авг',
      'Сен',
      'Окт',
      'Ноя',
      'Дек'
    ],
    today: 'Сегодня',
    clear: 'Очистить'
  });

  const {
    field,
    fieldState: { error, isDirty }
  } =
    name !== undefined
      ? useController({
          name,
          rules: handleRules(),
          defaultValue: ''
        })
      : {
          field: null,
          fieldState: {
            error: null,
            isDirty: null
          }
        };

  const nameValues = () => {
    if (!field) return;
    if (selectionMode === 'single') {
      return singleValue(field.value);
    } else if (selectionMode === 'range') {
      return rangeValues(field.value);
    } else if (selectionMode === 'multiple') {
      return multipleValues(field.value);
    }
  };

  const singleValue = (value: any) => {
    return typeof value === 'string' ? new Date(value) : value;
  };

  const rangeValues = (values: any): (Date | null)[] | null => {
    if (values === null) {
      return null;
    }
    if (Object.prototype.toString.call(values) === '[object Array]') {
      if (
        (values.at(0) === null && values.at(1) === null) ||
        (values.length === 1 && !values.at(0))
      ) {
        return null;
      }
      return values.map((value: any) => {
        if (typeof value === 'string') {
          return new Date(value);
        } else {
          return value;
        }
      });
    }
    return null;
  };

  const multipleValues = (values: any): Date[] | null => {
    if (values) {
      if (Object.prototype.toString.call(values) !== '[object Array]') {
        return [new Date(values)];
      }
      return values
        .filter((value: any) => value !== null)
        .map((value: any) => {
          if (typeof value === 'string') {
            return new Date(value);
          } else {
            return value;
          }
        });
    }
    return null;
  };

  const [isShowTooltipHelp, setTooltipHelp] = useState(false);

  const valueSetter =
    selectionMode === 'single'
      ? singleValue(value)
      : selectionMode === 'range'
        ? rangeValues(value)
        : multipleValues(value);

  const [date1, setDate1] = useState<any>(null);

  useEffect(() => {
    if (!date1) {
      setDate1(valueSetter);
    }
  }, [value]);

  useEffect(() => {
    if (field) {
      if (!date1 && field.value) {
        setDate1(nameValues());
      }
    }
  }, [field]);

  useEffect(() => {
    if (field && date1) {
      if (outputType === 'JavaInstant') {
        if (selectionMode === 'single') {
          field.onChange(moment(date1).toISOString(true).substring(0, 19).concat('Z'));
        } else {
          field.onChange(dateArr2JavaInstant(date1));
        }
      } else if (outputType === 'yyyy-mm-dd') {
        if (selectionMode === 'single') {
          field.onChange(moment(date1).toISOString(true).substring(0, 10));
        } else {
          field.onChange(dateArr2YMDString(date1));
        }
      } else {
        field.onChange(date1);
      }
    }
  }, [date1]);

  useEffect(() => {
    if (action && date1) {
      if (outputType === 'JavaInstant') {
        if (selectionMode === 'single') {
          action(moment(date1).toISOString(true).substring(0, 19).concat('Z'));
        } else {
          action(dateArr2JavaInstant(date1));
        }
      } else if (outputType === 'yyyy-mm-dd') {
        if (selectionMode === 'single') {
          action(moment(date1).toISOString(true).substring(0, 10));
        } else {
          action(dateArr2YMDString(date1));
        }
      } else {
        action(date1);
      }
    }
  }, [date1]);

  function dateArr2JavaInstant(array: (Date | null)[]): (string | null)[] {
    return array.map(value => {
      if (value === null) {
        return value;
      } else {
        return moment(value).toISOString(true).substring(0, 19).concat('Z');
      }
    });
  }

  function dateArr2YMDString(array: (Date | null)[]): (string | null)[] {
    return array.map(value => {
      if (value === null) {
        return value;
      } else {
        return moment(value).toISOString(true).substring(0, 10);
      }
    });
  }

  function clearCalendar() {
    setDate1(null);
    if (action) {
      action(null);
    }
    if (setter) {
      setter(null);
    }
  }

  return (
    <label
      className={`${classNameLabel} ${
        error && classNameError
      } ${isDirty && !error && classNameValid}`}>
      {label}
      <div className='input-container'>
        <DefaultCalendar
          value={date1}
          locale='ru'
          selectionMode={selectionMode}
          disabled={disabled}
          className={`calendar ${classNameCalendar}`}
          view={view}
          dateFormat={dateFormat}
          minDate={minDate}
          maxDate={maxDate}
          showButtonBar={showButtonBar}
          showIcon={showIcon}
          showWeek={showWeek}
          inline={inline}
          dateTemplate={dateTemplate}
          onChange={(e: { value: any }) => {
            setDate1(e.value);
            if (setter) {
              setter(e.value);
            }
          }}
          icon={date1 ? <CrossIcon onClick={clearCalendar} /> : <CalendarIcon />}
        />
        {error &&
          !disabled &&
          (tooltipType === 'default' ? (
            <ErrorTooltip error={error} iconClassName='' />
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
      </div>
    </label>
  );
};
