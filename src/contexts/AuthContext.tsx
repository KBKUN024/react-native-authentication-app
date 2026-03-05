import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../utils/auth";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
});

export function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // onAuthStateChanged 会在以下情况触发：
    // 1. App 启动时（从 AsyncStorage 恢复会话）
    // 2. 用户登录 / 注册成功
    // 3. 用户登出
    // 4. Firebase 检测到 token 失效（被吊销、账号被禁用等）
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("Auth state changed:", currentUser);
      setUser(currentUser);
      setIsLoading(false);
    });
    return unsubscribe; // 组件卸载时自动取消监听，这里直接返回 unsubscribe 函数即可，因为它本身就是一个函数，符合 useEffect 的清理函数要求，react会在组件卸载时自动调用它来取消监听。
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
