import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DiscoveryScreen: React.FC = () => {
  const navigate = useNavigate();
  const [currentProfile, setCurrentProfile] = useState(0);

  const profiles = [
    { name: '지수', age: 25, bio: '여행과 카페를 좋아해요', compatibility: 92 },
    { name: '민지', age: 27, bio: '책 읽기와 영화 감상이 취미예요', compatibility: 88 },
    { name: '서연', age: 24, bio: '운동과 요리를 즐겨해요', compatibility: 85 }
  ];

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      alert('매치되었습니다! 🎉');
    }
    
    if (currentProfile < profiles.length - 1) {
      setCurrentProfile(currentProfile + 1);
    } else {
      setCurrentProfile(0);
    }
  };

  const profile = profiles[currentProfile];

  return (
    <div className="screen">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 className="title" style={{ fontSize: '24px', margin: 0 }}>Discovery</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="button" 
            style={{ padding: '10px', fontSize: '14px' }}
            onClick={() => navigate('/matches')}
          >
            매치
          </button>
          <button 
            className="button" 
            style={{ padding: '10px', fontSize: '14px' }}
            onClick={() => navigate('/messages')}
          >
            메시지
          </button>
          <button 
            className="button" 
            style={{ padding: '10px', fontSize: '14px' }}
            onClick={() => navigate('/profile')}
          >
            프로필
          </button>
        </div>
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="card" style={{ textAlign: 'center', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ width: '200px', height: '200px', background: '#f0f0f0', borderRadius: '50%', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
            👤
          </div>
          <h2 style={{ color: '#333', marginBottom: '10px' }}>{profile.name}, {profile.age}</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>{profile.bio}</p>
          <div style={{ background: '#FF6B6B', color: 'white', padding: '10px', borderRadius: '20px', display: 'inline-block', margin: '0 auto' }}>
            호환성: {profile.compatibility}%
          </div>
        </div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
        <button 
          className="button" 
          style={{ background: '#ff4757', width: '80px', height: '80px', borderRadius: '50%', fontSize: '24px' }}
          onClick={() => handleSwipe('left')}
        >
          ❌
        </button>
        <button 
          className="button" 
          style={{ background: '#2ed573', width: '80px', height: '80px', borderRadius: '50%', fontSize: '24px' }}
          onClick={() => handleSwipe('right')}
        >
          ❤️
        </button>
      </div>
    </div>
  );
};

export default DiscoveryScreen;