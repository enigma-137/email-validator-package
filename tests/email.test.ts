import { validateEmail } from "../src/validators/email";

test("valid email", () => {
  expect(validateEmail("test@example.com").valid).toBe(true);
});

test("invalid email", () => {
  expect(validateEmail("wrong-email").valid).toBe(false);
});
