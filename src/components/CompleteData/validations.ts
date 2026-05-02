const defaultMessage = 'Это поле обязательно для заполнения';

export const validations = {
  name: {
    required: defaultMessage,
    minLength: {
      value: 5,
      message: 'Поле должно содержать как минимум 5 символов'
    },
    pattern: {
      value: /^[а-яА-Я\s-]+$/,
      message: 'Это поле может содержать только кириллицу, тире и пробелы'
    }
  },
  passportIssuedBy: {
    required: defaultMessage,
    pattern: {
      value: /^( *?[А-ЯЁа-яё".,\-–—−] *?){10,}$/,
      message: 'Поле может содержать кириллицу, пробел, дефис, тире, точку, запятую и символ "\n' +
          'Поле должно содержать минимум 10 символов'
    },
  },
  bankName: {
    required: defaultMessage,
    pattern: {
      value: /^[а-яё\d\s\-\.,'"]+$/i,
      message: 'Это поле может содержать только кириллицу, цифры и символы "".,-'
    },
    minLength: {
      value: 5,
      message: 'Поле должно содержать как минимум 5 символов'
    }
  },
  orgName: {
    required: defaultMessage,
    pattern: {
      value: /^( *?[А-ЯЁа-яё\d,\-–—−ʼ'’] *?){2,}$/,
      message: 'Поле не должно содержать латинских букв.\n' +
          'Поле должно содержать минимум 2 символа'
    }
  },
  ogrn: {
    required: defaultMessage,
    pattern: {
      value: /^\d{13}$|^\d{15}$/,
      message: 'Поле может содержать только цифры, 13 либо 15 штук'
    }
  },
  kpp: {
    required: defaultMessage,
    pattern: {
      value: /^\d{9}$|^0$/,
      message: 'Поле должно содержать 9 цифр (для ИП введите 0)'
    }
  },
  mask: {
    required: defaultMessage
  },
  registrationAddr: {
    pattern: {
      value: /^[А-Яа-я0-9\s\-.,/"']+$/i,
      message: 'Это поле может содержать только кириллицу, цифры и символы "".,-/'
    },
    minLength: {
      value: 2,
      message: 'Поле должно содержать как минимум 2 символа'
    }
  },
};
