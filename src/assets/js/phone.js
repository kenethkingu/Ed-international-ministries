const COUNTRY_CODE_LENGTH = 3;
const GROUP_SIZE = 3;
const MIN_DIGITS = 9;
const MAX_DIGITS = 15;

const PHONE_PATTERN = new RegExp(`^\\+\\d{${MIN_DIGITS},${MAX_DIGITS}}$`);
const GROUP_PATTERN = new RegExp(`\\d{1,${GROUP_SIZE}}`, "g");

export function validPhones(phones) {
  return (phones ?? []).filter((number) => typeof number === "string" && PHONE_PATTERN.test(number));
}

export function telHref(number) {
  return `tel:${number}`;
}

export function formatPhone(number) {
  const digits = number.slice(1);
  const groups = digits.slice(COUNTRY_CODE_LENGTH).match(GROUP_PATTERN) ?? [];
  return [`+${digits.slice(0, COUNTRY_CODE_LENGTH)}`, ...groups].join(" ");
}
