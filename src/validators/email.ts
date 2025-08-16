export function validateEmail(email: string): { valid: boolean; error?: string } {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return { valid: false, error: "You need an actual Email to sign in" };
  if (!regex.test(email)) return { valid: false, error: "The provided email is an invalid email format" };
  return { valid: true };
}
