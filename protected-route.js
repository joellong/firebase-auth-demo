import { getAuth, onAuthStateChanged } from "firebase/auth";
export function protectRoute(redirect = "/login") {
  onAuthStateChanged(getAuth(), (user) => {
    if (!user && location.pathname !== redirect) {
      location.href = redirect;
    }
  });
}
