import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export async function createUser(email: string, password: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    console.log("userCredential======>", userCredential);
    return userCredential.user;
  } catch (error) {
    console.error("Error creating user:", error);
    throw new Error(
      error instanceof Error ? error.message : "Failed to create user",
    );
  }
}

export async function signIn(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    console.log("userCredential======>", userCredential);
    return userCredential.user;
  } catch (error) {
    console.error("Error signing in:", error);
    throw new Error(
      error instanceof Error ? error.message : "Failed to sign in",
    );
  }
}

export async function signOut() {
  await firebaseSignOut(auth);
}

/**
 * 获取当前用户的 ID Token，用于向后端 API 发送认证请求。
 * Token 有效期为 1 小时，传入 true 可强制刷新。
 * Firebase SDK 在 token 过期时会自动刷新，通常无需手动传 true。
 *
 * 使用示例：
 *   const token = await getAuthToken();
 *   fetch('/api/data', { headers: { Authorization: `Bearer ${token}` } });
 */
export async function getAuthToken(forceRefresh = false): Promise<string> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error("No authenticated user");
  }
  return currentUser.getIdToken(forceRefresh);
}
