import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  auth,
  googleProvider,
  facebookProvider,
} from './firebase';
import {
  signInWithPopup,
  signInWithRedirect,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth';

type User = {
  name: string;
  email?: string;
  provider?: 'email' | 'google' | 'facebook' | 'mock';
};

type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  loginWithEmail: (email: string, password: string) => Promise<User>;
  loginWithGoogle: () => Promise<User>;
  loginWithFacebook: () => Promise<User>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<void>;
  skipLogin: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'kc_current_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const loginWithEmail = async (email: string) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, 'dummy-password');
      const fu = cred.user as FirebaseUser;
      const u = { name: fu.displayName || email.split('@')[0], email: fu.email || email, provider: 'email' } as User;
      persist(u);
      return u;
    } catch (e) {
      // if sign-in fails, create account (simple flow) — in real apps, separate register flow
      const created = await createUserWithEmailAndPassword(auth, email, 'dummy-password');
      const fu = created.user as FirebaseUser;
      const u = { name: fu.displayName || email.split('@')[0], email: fu.email || email, provider: 'email' } as User;
      persist(u);
      return u;
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fu = result.user as FirebaseUser;
      const u = { name: fu.displayName || 'Google User', email: fu.email || undefined, provider: 'google' } as User;
      persist(u);
      return u;
    } catch (err) {
      // Some browsers or environments block popup-based OAuth flows.
      // Fall back to redirect-based sign-in which works in restrictive browsers and WebViews.
      await signInWithRedirect(auth, googleProvider);
      // After redirect completes, Firebase will handle the sign-in; return a placeholder until state is restored.
      return Promise.resolve({ name: 'Google User', provider: 'google' } as User);
    }
  };

  const loginWithFacebook = async () => {
    try {
      const result = await signInWithPopup(auth, facebookProvider);
      const fu = result.user as FirebaseUser;
      const u = { name: fu.displayName || 'Facebook User', email: fu.email || undefined, provider: 'facebook' } as User;
      persist(u);
      return u;
    } catch (err) {
      await signInWithRedirect(auth, facebookProvider);
      return Promise.resolve({ name: 'Facebook User', provider: 'facebook' } as User);
    }
  };

  const forgotPassword = async (email: string) => {
    // use Firebase to send reset email
    await sendPasswordResetEmail(auth, email);
    return Promise.resolve();
  };

  const logout = () => persist(null);
  // sign out from firebase as well
  const firebaseLogout = async () => {
    await signOut(auth);
    persist(null);
  };

  const skipLogin = () => {
    // mark as not logged in but allowed to preview; we don't persist a user.
    persist(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loginWithEmail,
        loginWithGoogle,
        loginWithFacebook,
        logout: firebaseLogout,
        forgotPassword,
        skipLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export default AuthProvider;
