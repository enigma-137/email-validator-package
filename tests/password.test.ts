import { validatePassword } from "../src/validators/password";

describe("Password Validator", () => {
  test("valid strong password", () => {
    const result = validatePassword("Str0ng!Pass");
    expect(result.valid).toBe(true);
    expect(result.errors.length).toBe(0);
  });

  test("too short password", () => {
    const result = validatePassword("Ab1!");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password must be at least 8 characters");
  });

  test("missing uppercase", () => {
    const result = validatePassword("password123!");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("At least one uppercase letter required");
  });

  test("missing number", () => {
    const result = validatePassword("Password!");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("At least one number required");
  });

  test("missing special character", () => {
    const result = validatePassword("Password123");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("At least one special character required");
  });

  test("exceeds max length", () => {
    const result = validatePassword("A".repeat(25), { maxLength: 20 });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password must not exceed 20 characters");
  });

  test("custom options (no special char required)", () => {
    const result = validatePassword("Password123", { requireSpecialChar: false });
    expect(result.valid).toBe(true);
    expect(result.errors.length).toBe(0);
  });
});
