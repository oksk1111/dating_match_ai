import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="screen">
      <div className="header">
        <h1 className="title">TrueMatch AI</h1>
        <p className="subtitle">AI가 만나게 해주는 진짜 인연</p>
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="card">
          <h2 style={{ color: '#FF6B6B', marginBottom: '15px' }}>🧠 AI 성향 분석</h2>
          <p>Big Five 성격 모델로 당신의 성향을 정확히 분석합니다</p>
        </div>
        
        <div className="card">
          <h2 style={{ color: '#4ECDC4', marginBottom: '15px' }}>🔐 신원 인증</h2>
          <p>3단계 검증으로 안전한 만남을 보장합니다</p>
        </div>
        
        <div className="card">
          <h2 style={{ color: '#2ed573', marginBottom: '15px' }}>💬 스마트 매칭</h2>
          <p>AI가 추천하는 최적의 상대방을 만나보세요</p>
        </div>
      </div>
      
      <button className="button" onClick={() => navigate('/login')}>
        시작하기
      </button>
    </div>
  );
};

export default OnboardingScreen;