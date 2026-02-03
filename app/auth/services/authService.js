
import {
  createUserWithEmailAndPassword
} from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";

import { auth } from "../../services/firebase/auth";
import { db } from "../../services/firebase/firebaseConfig";

export const AuthService = {
  async register({ email, password, fullName }) {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await setDoc(doc(db, "users", user.uid), {
      fullName,
      email,
      createdAt: new Date(),
    });

    return user;
  },
};
