import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import auth from "../../Firebase/firebase.config.js";

class AuthService {
  constructor() {
    this.auth = auth;
    this.googleProvider = new GoogleAuthProvider();
  }

  registerUser(email, password) {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  async updateUserProfile(name, photoURL) {
    return updateProfile(this.auth.currentUser, {
      displayName: name,
      photoURL: photoURL,
    });
  }

  loginUser(email, password) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  loginWithGoogle() {
    return signInWithPopup(this.auth, this.googleProvider);
  }

  logoutUser() {
    return signOut(this.auth);
  }
}

const authService = new AuthService();

export default authService;