const authErrors = {
  "auth/user-not-found": "No account with this email.",
  "auth/wrong-password": "Incorrect password.",
  "auth/email-already-in-use": "Email already registered."
};
export function friendlyError(code) {
  return authErrors[code] || "Something went wrong.";
}
