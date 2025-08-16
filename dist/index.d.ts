declare function validateEmail(email: string): {
    valid: boolean;
    error?: string;
};

interface PasswordOptions {
    minLength?: number;
    maxLength?: number;
    requireUppercase?: boolean;
    requireNumber?: boolean;
    requireSpecialChar?: boolean;
}
declare function validatePassword(password: string, options?: PasswordOptions): {
    valid: boolean;
    errors: string[];
};

declare function validateName(name: string, minLength?: number, maxLength?: number): {
    valid: boolean;
    error?: string;
};

declare function validateCustom(value: string, validator: (val: string) => boolean, errorMessage?: string): {
    valid: boolean;
    error?: string;
};

export { validateCustom, validateEmail, validateName, validatePassword };
