import { GoogleAuthProvider, signInWithPopup, getAuth } from "firebase/auth";
export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  const res = await signInWithPopup(getAuth(), provider);
  return res.user;
}
