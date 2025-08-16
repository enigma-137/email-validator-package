export function validateCustom(
  value: string,
  validator: (val: string) => boolean,
  errorMessage = "Invalid input"
): { valid: boolean; error?: string } {
  if (!validator(value)) return { valid: false, error: errorMessage };
  return { valid: true };
}
