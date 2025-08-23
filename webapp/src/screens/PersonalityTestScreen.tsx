import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PersonalityTestScreen: React.FC = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const questions = [
    "새로운 사람들과 만나는 것을 좋아합니다",
    "계획을 세우고 체계적으로 일을 처리합니다",
    "다른 사람의 감정에 공감을 잘 합니다",
    "새로운 경험과 아이디어에 열려있습니다",
    "스트레스 상황에서도 침착함을 유지합니다"
  ];

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      navigate('/verification');
    }
  };

  return (
    <div className="screen">
      <div className="header">
        <h1 className="title">성격 분석</h1>
        <p className="subtitle">질문 {currentQuestion + 1} / {questions.length}</p>
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="card">
          <h2 style={{ color: '#333', marginBottom: '20px', textAlign: 'center' }}>
            {questions[currentQuestion]}
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button className="button" onClick={() => handleAnswer(5)}>
              매우 그렇다
            </button>
            <button className="button" onClick={() => handleAnswer(4)}>
              그렇다
            </button>
            <button className="button" onClick={() => handleAnswer(3)}>
              보통이다
            </button>
            <button className="button" onClick={() => handleAnswer(2)}>
              그렇지 않다
            </button>
            <button className="button" onClick={() => handleAnswer(1)}>
              전혀 그렇지 않다
            </button>
          </div>
        </div>
      </div>
      
      <div style={{ height: '10px', background: 'rgba(255,255,255,0.3)', borderRadius: '5px', margin: '20px 0' }}>
        <div 
          style={{ 
            height: '100%', 
            background: 'white', 
            borderRadius: '5px',
            width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            transition: 'width 0.3s ease'
          }}
        />
      </div>
    </div>
  );
};

export default PersonalityTestScreen;