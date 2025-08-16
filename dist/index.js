"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  validateCustom: () => validateCustom,
  validateEmail: () => validateEmail,
  validateName: () => validateName,
  validatePassword: () => validatePassword
});
module.exports = __toCommonJS(index_exports);

// src/validators/email.ts
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return { valid: false, error: "You need an actual Email to sign in" };
  if (!regex.test(email)) return { valid: false, error: "The provided email is an invalid email format" };
  return { valid: true };
}

// src/validators/password.ts
function validatePassword(password, options = { minLength: 8, requireUppercase: true, requireNumber: true, requireSpecialChar: true }) {
  const errors = [];
  if (!password) errors.push("Password is required");
  if (password.length < (options.minLength || 8)) errors.push(`Password must be at least ${options.minLength} characters`);
  if (options.maxLength && password.length > options.maxLength) errors.push(`Password must not exceed ${options.maxLength} characters`);
  if (options.requireUppercase && !/[A-Z]/.test(password)) errors.push("At least one uppercase letter required");
  if (options.requireNumber && !/[0-9]/.test(password)) errors.push("At least one number required");
  if (options.requireSpecialChar && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) errors.push("At least one special character required");
  return { valid: errors.length === 0, errors };
}

// src/validators/name.ts
function validateName(name, minLength = 2, maxLength = 50) {
  const regex = /^[a-zA-Z\s]+$/;
  if (!name) return { valid: false, error: "Name is required" };
  if (name.length < minLength) return { valid: false, error: `Name must be at least ${minLength} characters` };
  if (name.length > maxLength) return { valid: false, error: `Name must not exceed ${maxLength} characters` };
  if (!regex.test(name)) return { valid: false, error: "Name can only contain letters and spaces" };
  return { valid: true };
}

// src/validators/custom.ts
function validateCustom(value, validator, errorMessage = "Invalid input") {
  if (!validator(value)) return { valid: false, error: errorMessage };
  return { valid: true };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  validateCustom,
  validateEmail,
  validateName,
  validatePassword
});
