export function validateName(
  name: string,
  minLength = 2,
  maxLength = 50
): { valid: boolean; error?: string } {
  const regex = /^[a-zA-Z\s]+$/;

  if (!name) return { valid: false, error: "Name is required" };
  if (name.length < minLength) return { valid: false, error: `Name must be at least ${minLength} characters` };
  if (name.length > maxLength) return { valid: false, error: `Name must not exceed ${maxLength} characters` };
  if (!regex.test(name)) return { valid: false, error: "Name can only contain letters and spaces" };

  return { valid: true };
}
