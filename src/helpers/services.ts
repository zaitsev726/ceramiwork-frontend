export const checkNullProperties = (obj: any) => {
  let isNull = false;

  for (const key in obj) {
    if (obj[key] === null || obj[key] === '') {
      isNull = true;
      break;
    }
  }
  return isNull;
};

export const getKeyByValue = (object: any, value: any) => {
  return Object.keys(object).find(key => object[key] === value);
};
