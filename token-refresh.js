import { getAuth, onIdTokenChanged } from "firebase/auth";
export function watchToken(cb) {
  return onIdTokenChanged(getAuth(), async (user) => {
    const token = user ? await user.getIdToken() : null;
    cb(token);
  });
}
