import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    navigate('/discovery');
  };

  return (
    <div className="screen">
      <div className="header">
        <h1 className="title">로그인</h1>
        <p className="subtitle">TrueMatch AI에 오신 것을 환영합니다</p>
      </div>
      
      <div style={{ flex: 1 }}>
        <input
          className="input"
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input"
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <button className="button" onClick={handleLogin}>
          로그인
        </button>
        
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <span style={{ color: 'white' }}>계정이 없으신가요? </span>
          <button 
            style={{ background: 'none', border: 'none', color: 'white', textDecoration: 'underline', cursor: 'pointer' }}
            onClick={() => navigate('/register')}
          >
            회원가입
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;