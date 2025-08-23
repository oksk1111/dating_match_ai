import React from 'react';
import { useNavigate } from 'react-router-dom';

const MatchesScreen: React.FC = () => {
  const navigate = useNavigate();

  const matches = [
    { name: '지수', lastMessage: '안녕하세요! 반가워요 😊', time: '2분 전' },
    { name: '민지', lastMessage: '프로필 사진이 멋져요!', time: '1시간 전' },
    { name: '서연', lastMessage: '같이 카페 가실래요?', time: '3시간 전' }
  ];

  return (
    <div className="screen">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 className="title" style={{ fontSize: '24px', margin: 0 }}>매치</h1>
        <button 
          className="button" 
          style={{ padding: '10px', fontSize: '14px' }}
          onClick={() => navigate('/discovery')}
        >
          뒤로
        </button>
      </div>
      
      <div style={{ flex: 1 }}>
        {matches.map((match, index) => (
          <div 
            key={index} 
            className="card" 
            style={{ cursor: 'pointer', marginBottom: '15px' }}
            onClick={() => navigate('/messages')}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '60px', height: '60px', background: '#f0f0f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginRight: '15px' }}>
                👤
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: '#333', marginBottom: '5px' }}>{match.name}</h3>
                <p style={{ color: '#666', fontSize: '14px' }}>{match.lastMessage}</p>
              </div>
              <span style={{ color: '#999', fontSize: '12px' }}>{match.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatchesScreen;