import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="screen">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 className="title" style={{ fontSize: '24px', margin: 0 }}>프로필</h1>
        <button 
          className="button" 
          style={{ padding: '10px', fontSize: '14px' }}
          onClick={() => navigate('/discovery')}
        >
          뒤로
        </button>
      </div>
      
      <div style={{ flex: 1 }}>
        <div className="card" style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ width: '120px', height: '120px', background: '#f0f0f0', borderRadius: '50%', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
            👤
          </div>
          <h2 style={{ color: '#333', marginBottom: '10px' }}>김민수, 28</h2>
          <p style={{ color: '#666' }}>소프트웨어 개발자</p>
        </div>
        
        <div className="card">
          <h3 style={{ color: '#FF6B6B', marginBottom: '15px' }}>🧠 성격 분석 결과</h3>
          <div style={{ marginBottom: '10px' }}>
            <span>외향성: </span>
            <div style={{ background: '#f0f0f0', height: '10px', borderRadius: '5px', display: 'inline-block', width: '200px', marginLeft: '10px' }}>
              <div style={{ background: '#FF6B6B', height: '100%', width: '75%', borderRadius: '5px' }}></div>
            </div>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <span>성실성: </span>
            <div style={{ background: '#f0f0f0', height: '10px', borderRadius: '5px', display: 'inline-block', width: '200px', marginLeft: '10px' }}>
              <div style={{ background: '#4ECDC4', height: '100%', width: '85%', borderRadius: '5px' }}></div>
            </div>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <span>친화성: </span>
            <div style={{ background: '#f0f0f0', height: '10px', borderRadius: '5px', display: 'inline-block', width: '200px', marginLeft: '10px' }}>
              <div style={{ background: '#2ed573', height: '100%', width: '90%', borderRadius: '5px' }}></div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 style={{ color: '#4ECDC4', marginBottom: '15px' }}>✅ 인증 상태</h3>
          <p>📱 Basic 인증 완료</p>
          <p>🎓 Standard 인증 완료</p>
          <p style={{ color: '#999' }}>✅ Full Verified (미완료)</p>
        </div>
        
        <button className="button" style={{ width: '100%' }}>
          프로필 수정
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;