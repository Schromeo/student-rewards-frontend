import React from 'react';

export default function RegisterPage({ onNavigate }) {
  return (
    <div className="page-content">
      <div className="login-form">
        <h2>创建账户</h2>
        <p>注册功能待开发...</p>
        <p>我们的后端已经准备好了！只需要在这里加上对应的输入框和API调用即可。</p>
        <p className="form-link" onClick={() => onNavigate('/login')}>已有账户？去登录</p>
      </div>
    </div>
  )
}
