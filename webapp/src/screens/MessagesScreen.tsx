import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MessagesScreen: React.FC = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { text: '안녕하세요! 반가워요 😊', sender: 'other', time: '14:30' },
    { text: '안녕하세요! 저도 반가워요', sender: 'me', time: '14:32' },
    { text: '프로필을 보니 여행을 좋아하시는군요', sender: 'other', time: '14:35' }
  ]);

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { text: message, sender: 'me', time: '지금' }]);
      setMessage('');
    }
  };

  return (
    <div className="screen">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 className="title" style={{ fontSize: '24px', margin: 0 }}>지수</h1>
        <button 
          className="button" 
          style={{ padding: '10px', fontSize: '14px' }}
          onClick={() => navigate('/matches')}
        >
          뒤로
        </button>
      </div>
      
      <div style={{ flex: 1, background: 'white', borderRadius: '20px', padding: '20px', marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', marginBottom: '20px' }}>
          {messages.map((msg, index) => (
            <div 
              key={index} 
              style={{ 
                display: 'flex', 
                justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                marginBottom: '10px'
              }}
            >
              <div style={{
                background: msg.sender === 'me' ? '#FF6B6B' : '#f0f0f0',
                color: msg.sender === 'me' ? 'white' : '#333',
                padding: '10px 15px',
                borderRadius: '20px',
                maxWidth: '70%'
              }}>
                <p style={{ margin: 0 }}>{msg.text}</p>
                <small style={{ opacity: 0.7, fontSize: '12px' }}>{msg.time}</small>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            className="input"
            type="text"
            placeholder="메시지를 입력하세요..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            style={{ flex: 1, margin: 0 }}
          />
          <button 
            className="button" 
            onClick={sendMessage}
            style={{ padding: '15px 20px', margin: 0 }}
          >
            전송
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessagesScreen;