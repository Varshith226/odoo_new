export function validatePassword(pass) {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,})/;
  return regex.test(pass);
}

export function handleSignup(password) {
  if (!validatePassword(password)) {
    return { ok: false, message: 'Password must be 8+ chars, with uppercase, lowercase, and a special character.' };
  }
  // Logic to create 'portal user' only from signup can be implemented by caller
  return { ok: true };
}

const SignupUtils = { validatePassword, handleSignup };
export default SignupUtils;