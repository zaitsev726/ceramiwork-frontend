type validationError = {
  isValid: boolean;
  text: string;
};

export const isRequiredField = (field: string): validationError => {
  const result: validationError = {
    isValid: true,
    text: ''
  };

  if (!field) {
    result.isValid = false;
    result.text = 'Обязательно поле';
  }

  return result;
};

export const isValidEmail = (field: string): validationError => {
  const result: validationError = {
    isValid: true,
    text: ''
  };

  if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(field)) {
    result.isValid = false;
    result.text = 'Неверный email';
  }

  return result;
};

export const isValidPassword = (field: string): validationError => {
  const result: validationError = {
    isValid: true,
    text: ''
  };

  if (!/(?=.*[0-9])(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z!@#$%^&*]{6,}/g.test(field)) {
    result.isValid = false;
    result.text =
      'Пароль должен быть не менее 8 символов длиной и содержать в себе латинские буквы от a-z, использование заглавных и строчных букв, а так же использование одной цифры или символа';
  }

  return result;
};

export const isIdenticalPasswords = (password1: string, password2: string): validationError => {
  const result: validationError = {
    isValid: true,
    text: ''
  };

  if (
    !(
      isValidPassword(password1).isValid &&
      isValidPassword(password2).isValid &&
      password1 === password2
    )
  ) {
    result.isValid = false;
    result.text = 'Пароли не совпадают';
  }

  return result;
};

export const isNumericRequiredLength = (field: string, length: number): validationError => {
  const result: validationError = {
    isValid: true,
    text: ''
  };

  const regexTest = new RegExp('^[0-9]{' + length + '}$');

  if (!regexTest.test(field)) {
    result.isValid = false;
    result.text = 'Неверные данные';
  }

  return result;
};
