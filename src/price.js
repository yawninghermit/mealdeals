// "7", "1.50", "1/slice" and "6 each" are money. "50% off", "2 for 1" and "1/2 off" are not.
const PLAIN_AMOUNT = /^(\d+(\.\d*)?|\.\d+)(\s*\/\s*[a-z].*|\s+(each|ea|per)\b.*)?$/i;

// A "$" straight before a word or a percentage is never meant. The form used to add one
// to everything, so deals saved back then can still read "$50% off".
const STRAY_DOLLAR = /^\$\s*(?=[a-z]|[\d.]+\s*%)/i;

export const tidyPrice = (text) => {
  const price = (text || "").trim().replace(STRAY_DOLLAR, "");
  return PLAIN_AMOUNT.test(price) ? "$" + price : price;
};
