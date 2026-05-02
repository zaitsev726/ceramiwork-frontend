export const formatPhoneNumber = phoneNumberString => {
  if (phoneNumberString === undefined) {
    return;
  }
  const cleaned = phoneNumberString.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/);
  if (match) {
    return `+7 (${match[2]}) ${match[3]}-${match[4]}-${match[5]}`;
  }
  return null;
};

export const phoneNumber2String = (phoneNumber: string) : string => {
  if (!phoneNumber) return '';
  if (phoneNumber.includes('+')) return phoneNumber;
  let maskedNumber: string;
  maskedNumber = '+'.concat(phoneNumber);
  maskedNumber = maskedNumber.slice(0, 2)
      .concat('(').concat(maskedNumber.slice(2, 5))
      .concat(')').concat(' ').concat(maskedNumber.slice(5, 8))
      .concat('-').concat(maskedNumber.slice(8, 10))
      .concat('-').concat(maskedNumber.slice(10));
  return maskedNumber;
}
