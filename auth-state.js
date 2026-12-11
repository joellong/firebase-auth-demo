import { getAuth, onAuthStateChanged } from "firebase/auth";
export function watchAuth(cb) {
  return onAuthStateChanged(getAuth(), cb);
}
