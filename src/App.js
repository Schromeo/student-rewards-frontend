import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CreateCouponPage from './pages/CreateCouponPage';
import ProfilePage from './pages/ProfilePage';
import { useAuth } from './context/AuthContext';
import './App.css';

function App() {
  // 我们用一个简单的 state 来管理当前“路由”
  const [route, setRoute] = useState(window.location.pathname);
  const { token } = useAuth();

  // 导航函数，传递给子组件
  const onNavigate = (path) => {
    window.history.pushState({}, '', path);
    setRoute(path);
  };

  // 监听浏览器前进后退事件
  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // 根据路由和登录状态，决定渲染哪个页面
  const renderPage = () => {
    switch (route) {
      case '/login':
        return <LoginPage onNavigate={onNavigate} />;
      case '/register':
        return <RegisterPage onNavigate={onNavigate} />;
      
      // -- Protected Routes --
      case '/create-coupon':
        return token ? <CreateCouponPage /> : <LoginPage onNavigate={onNavigate} />;
      case '/profile':
        return token ? <ProfilePage /> : <LoginPage onNavigate={onNavigate} />;
      case '/':
      default:
        return token ? <HomePage /> : <LoginPage onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="App">
      <Navbar onNavigate={onNavigate} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
