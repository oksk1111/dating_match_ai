import React from 'react';
import { useNavigate } from 'react-router-dom';

const VerificationScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="screen">
      <div className="header">
        <h1 className="title">신원 인증</h1>
        <p className="subtitle">안전한 만남을 위한 인증 단계</p>
      </div>
      
      <div style={{ flex: 1 }}>
        <div className="card">
          <h3 style={{ color: '#FF6B6B', marginBottom: '10px' }}>📱 Basic 인증</h3>
          <p>휴대폰 번호 + 얼굴 인증</p>
          <button className="button" style={{ marginTop: '10px' }}>
            인증하기
          </button>
        </div>
        
        <div className="card">
          <h3 style={{ color: '#4ECDC4', marginBottom: '10px' }}>🎓 Standard 인증</h3>
          <p>Basic + 학력/직업 인증</p>
          <button className="button" style={{ marginTop: '10px' }}>
            인증하기
          </button>
        </div>
        
        <div className="card">
          <h3 style={{ color: '#2ed573', marginBottom: '10px' }}>✅ Full Verified</h3>
          <p>Standard + 정부 발급 신분증</p>
          <button className="button" style={{ marginTop: '10px' }}>
            인증하기
          </button>
        </div>
      </div>
      
      <button 
        className="button" 
        onClick={() => navigate('/discovery')}
        style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}
      >
        나중에 하기
      </button>
    </div>
  );
};

export default VerificationScreen;