import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function LoginPage({ onNavigate }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:8080/api/v1/auth/authenticate', { username, password });
      login(response.data.token);
      onNavigate('/'); // 登录成功后跳转到主页
    } catch (err) {
      setError('登录失败，请检查用户名和密码！');
    }
  };

  return (
    <div className="page-content">
      <form onSubmit={handleLogin} className="login-form">
        <h2>请登录</h2>
        <input type="text" placeholder="用户名" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="密码" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">登录</button>
        {error && <p className="error-message">{error}</p>}
        <p className="form-link" onClick={() => onNavigate('/register')}>没有账户？去注册</p>
      </form>
    </div>
  );
}
