const BASE_URL = "https://wa.me/";
const MIN_DIGITS = 9;
const MAX_DIGITS = 15;
const NUMBER_PATTERN = new RegExp(`^\\d{${MIN_DIGITS},${MAX_DIGITS}}$`);

export function whatsappUrl(number, message) {
  if (typeof number !== "string" || !NUMBER_PATTERN.test(number) || !message) {
    return null;
  }
  return `${BASE_URL}${number}?text=${encodeURIComponent(message)}`;
}
