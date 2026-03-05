# 认证系统设计说明

## Q1：需要使用 Context 吗？

**结论：需要，已添加。**

原来的 `user` state 只存在于 `Navigation` 组件内部，子组件（如 `WelcomeScreen`）无法直接获取当前登录用户的信息（邮箱、UID 等）。

通过 `AuthContextProvider` + `useAuth()` Hook，任意层级的组件都可以访问认证状态：

```tsx
// 在任意子组件中使用
import { useAuth } from "../contexts/AuthContext";

function SomeComponent() {
  const { user, isLoading } = useAuth();
  // user.email / user.uid / user.displayName ...
}
```

**文件结构：**
```
src/
  contexts/
    AuthContext.tsx     ← 提供 user 和 isLoading
  App.tsx               ← 用 AuthContextProvider 包裹整个应用
  screens/index.tsx     ← 用 useAuth() 读取状态，切换 Stack
```

---

## Q2：从 WelcomeScreen 导航回 LoginScreen 会怎样？

**结论：不会发生，这是正确的设计行为。**

当前应用使用"双 Stack 切换"模式：

```
user === null  →  显示 AuthStack      (Login → Signup)
user !== null  →  显示 AuthenticatedStack  (Welcome → ...)
```

两个 Stack 是完全独立的，**没有共享的导航历史**。

- 已登录用户处于 `AuthenticatedStack`，其中**没有** Login/Signup 页面，所以无法回退到它们
- Header 的返回按钮只在同一 Stack 内有意义
- 用户若执行 `signOut()`，`onAuthStateChanged` 触发 `user → null`，整个 Stack 切换回 `AuthStack`，这是唯一的"回到登录页"方式

这不是缺陷，而是主流 App 的标准认证导航模式（参考 Instagram、微信等）。

---

## Q3：用户信息失效了会怎样？

Firebase 的 token 分为两种：

| Token | 有效期 | 存储位置 |
|---|---|---|
| ID Token (JWT) | **1 小时** | 内存 |
| Refresh Token | 长期（除非被吊销） | AsyncStorage |

### 正常失效（ID Token 过期）

Firebase SDK **自动处理**：在调用 `getIdToken()` 或发起需要认证的请求时，SDK 检测到 ID Token 过期，会用 Refresh Token 自动换取新的 ID Token。对应用完全透明，`user` 对象始终有效。

### 强制失效（管理员吊销、账号被禁用）

在以下情况 Firebase 会强制让会话失效：
- 在 Firebase Console 手动吊销用户的 token
- 用户在另一设备修改了密码
- 账号被管理员禁用

此时 `onAuthStateChanged` 会收到 `user === null`，应用自动切回登录页。

> ⚠️ 注意：这个通知不是实时的，最长可能有 **1 小时延迟**（等 ID Token 自然过期后才会发现 Refresh Token 也失效了）。如果业务对此敏感，需要在每次关键操作前调用 `user.reload()` 强制刷新。

---

## Q4：后续 API 请求需要 Token 吗？

**需要 ID Token。**

如果你的后端 API 需要验证用户身份（如 REST API、自建服务器），请求时需在 Header 中携带 Firebase ID Token：

```ts
import { getAuthToken } from "../utils/auth";

async function fetchUserData() {
  const token = await getAuthToken(); // 自动刷新，无需手动判断过期
  
  const response = await fetch("https://your-api.com/user/data", {
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  
  return response.json();
}
```

后端用 Firebase Admin SDK 验证此 token：

```js
// 后端 Node.js 示例
const { admin } = require("firebase-admin");
const decodedToken = await admin.auth().verifyIdToken(idToken);
const uid = decodedToken.uid; // 获取用户 UID
```

### Firebase Realtime Database / Firestore 直连

如果直接使用 Firebase 的数据库产品，**不需要手动获取 token**，SDK 会自动处理。只需在 Firebase Console 配置安全规则：

```js
// Firestore 安全规则示例
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### `getAuthToken` 的位置

已添加到 `src/utils/auth.ts`，可直接导入使用：

```ts
import { getAuthToken } from "../utils/auth";
```

---

## 架构总览

```
App.tsx
└── AuthContextProvider          ← 监听 onAuthStateChanged，提供 user/isLoading
    └── Navigation (screens/index.tsx)
        ├── isLoading → LoadingOverlay
        ├── user === null → AuthStack
        │   ├── LoginScreen      ← 调用 signIn()，成功后 user 变更，自动跳转
        │   └── SignupScreen     ← 调用 createUser()
        └── user !== null → AuthenticatedStack
            └── WelcomeScreen    ← 调用 signOut()，user 变 null，自动跳转
```
