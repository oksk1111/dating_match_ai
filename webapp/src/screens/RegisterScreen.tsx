import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterScreen: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleRegister = () => {
    navigate('/personality-test');
  };

  return (
    <div className="screen">
      <div className="header">
        <h1 className="title">회원가입</h1>
        <p className="subtitle">새로운 인연을 시작해보세요</p>
      </div>
      
      <div style={{ flex: 1 }}>
        <input
          className="input"
          type="text"
          placeholder="이름"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input
          className="input"
          type="email"
          placeholder="이메일"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <input
          className="input"
          type="password"
          placeholder="비밀번호"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
        <input
          className="input"
          type="password"
          placeholder="비밀번호 확인"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
        />
        
        <button className="button" onClick={handleRegister}>
          회원가입
        </button>
        
        <div style={{ textAlign: 'center', margin: '20px 0' }}>
          <span style={{ color: 'white' }}>이미 계정이 있으신가요? </span>
          <button 
            style={{ background: 'none', border: 'none', color: 'white', textDecoration: 'underline', cursor: 'pointer' }}
            onClick={() => navigate('/login')}
          >
            로그인
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterScreen;