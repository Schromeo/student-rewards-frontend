import React, { useState, createContext, useContext } from 'react';

// 创建一个 Context 对象
const AuthContext = createContext(null);

// AuthProvider 组件，它会把 "认证状态" 提供给它下面的所有子组件
export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('auth-token') || null);
  const [user, setUser] = useState(null); // 可以用来存储更详细的用户信息

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem('auth-token', newToken);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('auth-token');
  };

  // 我们传下去的值
  const authValue = { token, user, login, logout, setUser };

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
}

// 这是一个自定义Hook，让我们可以方便地在任何组件里获取认证状态
export function useAuth() {
  return useContext(AuthContext);
}
