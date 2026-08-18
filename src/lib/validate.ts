const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: unknown): boolean {
  return typeof value === "string" && EMAIL_REGEX.test(value) && value.length <= 254;
}

export function isNonEmptyString(value: unknown, maxLength = 2000): boolean {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}
