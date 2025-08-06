/* Form configuration */
export const FORM_CONFIG = {
  maxInputLength: 255,
  minPasswordLength: 8,
  usernameRegex: /^[a-zA-Z0-9]+$/,
  emailRegex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  errorMessage: {
    required: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    shortPassword: 'Password must be at least 8 characters long'
  }
};