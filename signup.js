import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
export async function signup(email, password) {
  const res = await createUserWithEmailAndPassword(getAuth(), email, password);
  return res.user;
}
