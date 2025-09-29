import React from 'react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css'; // 我们会为它创建单独的样式

export default function Navbar({ onNavigate }) {
  const { token, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate('/login'); // 登出后跳转到登录页
  };

  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => onNavigate('/')}>
        学生奖励系统
      </div>
      <div className="nav-links">
        {token ? (
          <>
            <span onClick={() => onNavigate('/create-coupon')}>创建优惠券</span>
            <span onClick={() => onNavigate('/profile')}>个人资料</span>
            <button onClick={handleLogout} className="logout-button">退出登录</button>
          </>
        ) : (
          <>
            <span onClick={() => onNavigate('/login')}>登录</span>
            <span onClick={() => onNavigate('/register')}>注册</span>
          </>
        )}
      </div>
    </nav>
  );
}
