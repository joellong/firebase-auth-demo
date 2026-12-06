import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
const auth = getAuth();
export async function login(email, password) {
  const res = await signInWithEmailAndPassword(auth, email, password);
  return res.user;
}
