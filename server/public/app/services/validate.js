const PASSWORD_HINT = "At least 8 characters with a letter and a number";
const isStrongPassword = (value) => value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value);
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
export {
  PASSWORD_HINT,
  isEmail,
  isStrongPassword
};
