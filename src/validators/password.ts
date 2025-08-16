interface PasswordOptions {
  minLength?: number;
  maxLength?: number;
  requireUppercase?: boolean;
  requireNumber?: boolean;
  requireSpecialChar?: boolean;
}

export function validatePassword(
  password: string,
  options: PasswordOptions = { minLength: 8, requireUppercase: true, requireNumber: true, requireSpecialChar: true }
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!password) errors.push("Password is required");
  if (password.length < (options.minLength || 8)) errors.push(`Password must be at least ${options.minLength} characters`);
  if (options.maxLength && password.length > options.maxLength) errors.push(`Password must not exceed ${options.maxLength} characters`);
  if (options.requireUppercase && !/[A-Z]/.test(password)) errors.push("At least one uppercase letter required");
  if (options.requireNumber && !/[0-9]/.test(password)) errors.push("At least one number required");
  if (options.requireSpecialChar && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push("At least one special character required");

  return { valid: errors.length === 0, errors };
}
