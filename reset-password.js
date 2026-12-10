import { getAuth, sendPasswordResetEmail } from "firebase/auth";
export async function resetPassword(email) {
  await sendPasswordResetEmail(getAuth(), email);
  console.log("Reset email sent");
}
