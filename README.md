# TrueMatch AI - 차세대 AI 데이팅 앱

AI 기반 개인화 성향 분석과 글로벌 신원 인증을 특징으로 하는 혁신적인 데이팅 플랫폼입니다.

## 🚀 주요 기능

### 1. AI 기반 성향 분석
- **Big Five 성격 모델**: 개방성, 성실성, 외향성, 친화성, 신경성 분석
- **애착 유형 분석**: 안정형, 불안형, 회피형, 혼란형
- **대화 스타일 매칭**: 직접적, 외교적, 지지적, 분석적
- **실시간 호환성 점수**: AI가 계산하는 매칭 정확도

### 2. 다단계 신원 인증 시스템
- **Basic**: 휴대폰 번호 + 얼굴 인증
- **Standard**: Basic + 학력/직업 인증
- **Full Verified**: Standard + 정부 발급 신분증 + 신체 정보

### 3. 스마트 메시지 기능
- AI 기반 첫 메시지 추천
- 상대방 성향에 맞는 대화 주제 제안
- 자동 응답 초안 생성

### 4. 안전 및 보안
- AI 기반 사기 탐지
- 실시간 부적절한 콘텐츠 모니터링
- 프라이버시 보호 위치 서비스

## 📱 멀티플랫폼 앱 구조

### 🌐 웹 앱 (React)
**외부 접속 URL**: https://oksk1111.github.io/dating_match_ai/webapp/
```
webapp/
├── src/
│   ├── screens/        # 앱 화면들
│   │   ├── OnboardingScreen.tsx    # 온보딩
│   │   ├── LoginScreen.tsx         # 로그인
│   │   ├── RegisterScreen.tsx      # 회원가입
│   │   ├── PersonalityTestScreen.tsx # 성격 테스트
│   │   ├── VerificationScreen.tsx  # 신원 인증
│   │   ├── DiscoveryScreen.tsx     # 메인 매칭 화면
│   │   ├── MatchesScreen.tsx       # 매치 목록
│   │   ├── MessagesScreen.tsx      # 메시지
│   │   └── ProfileScreen.tsx       # 프로필
│   ├── App.tsx         # 메인 앱 컴포넌트
│   └── index.tsx       # 앱 진입점
├── public/
└── package.json
```

### 📱 모바일 앱 (React Native)
```
mobile/
├── src/
│   ├── components/     # 재사용 가능한 UI 컴포넌트
│   ├── screens/        # 앱 화면들 (웹앱과 동일한 구조)
│   ├── navigation/     # 앱 네비게이션
│   ├── types/          # TypeScript 타입 정의
│   ├── utils/          # 유틸리티 함수
│   └── services/       # API 및 외부 서비스
└── package.json
```

### 🖥️ 정적 웹사이트
**외부 접속 URL**: https://oksk1111.github.io/dating_match_ai/
```
web/
├── index.html          # 기본 랜딩 페이지
└── truematch.html      # 메인 마케팅 페이지
```

## 🛠️ 기술 스택

### 웹 앱 (React)
- **React 18**: 현대적인 웹 앱 개발
- **TypeScript**: 타입 안전성
- **React Router 6**: SPA 라우팅
- **CSS3**: 반응형 디자인
- **GitHub Pages**: 무료 호스팅

### 모바일 앱 (React Native)
- **React Native 0.72.4**: 크로스플랫폼 모바일 개발
- **TypeScript**: 타입 안전성
- **React Navigation 6**: 네비게이션
- **React Native Vector Icons**: 아이콘
- **React Native Linear Gradient**: 그라디언트
- **React Native Reanimated**: 애니메이션
- **React Native Gesture Handler**: 제스처 처리

### 정적 웹사이트
- **HTML5/CSS3/JavaScript**: 현대적인 웹 표준
- **Responsive Design**: 모바일 최적화

### 백엔드 (MCP Server)
- **Python**: 메인 백엔드 언어
- **Figma API**: 디자인 자동화
- **AI/ML**: 성향 분석 및 매칭 알고리즘

## 🚀 설치 및 실행 방법

### 1. 프로젝트 클론
```bash
git clone <repository-url>
cd dating_match
```

### 2. 웹 앱 실행 (React)
```bash
cd webapp

# 의존성 설치
npm install

# 개발 서버 시작
npm start

# 빌드 (배포용)
npm run build
```

**외부 접속**: https://oksk1111.github.io/dating_match_ai/webapp/

### 3. 모바일 앱 실행 (React Native)
```bash
cd mobile

# 의존성 설치
npm install

# iOS 실행 (Mac에서만)
npm run ios

# Android 실행
npm run android

# Metro 번들러 시작
npm start
```

### 4. 정적 웹사이트 실행
```bash
cd web

# 간단한 HTTP 서버로 실행
python -m http.server 8000

# 또는 Node.js http-server 사용
npx http-server
```

**외부 접속**: https://oksk1111.github.io/dating_match_ai/

### 5. MCP 서버 실행
```bash
# Python 가상환경 생성 및 활성화
python -m venv .venv
source .venv/bin/activate  # Linux/Mac
# .venv\Scripts\activate  # Windows

# 의존성 설치
cd mcp_server
pip install -r requirements.txt

# 서버 실행
python main.py
```

## 📋 주요 화면 미리보기

### 온보딩 화면
- 3단계 소개 슬라이드
- TrueMatch AI의 핵심 가치 소개
- 부드러운 전환 애니메이션

### 로그인/회원가입
- 소셜 로그인 지원 (Google, Facebook, Apple)
- 강력한 보안 인증
- 사용자 친화적 인터페이스

### 성격 분석 테스트
- 15문항 Big Five 성격 테스트
- 실시간 진행률 표시
- 개인화된 결과 리포트

### 메인 매칭 화면
- Tinder 스타일 스와이프 인터페이스
- 실시간 호환성 점수 표시
- 부드러운 카드 애니메이션
- AI 기반 매치 추천

## 🎨 디자인 시스템

### 컬러 팔레트
- **Primary**: #FF6B6B (코럴 핑크)
- **Secondary**: #4ECDC4 (터콰이즈)
- **Success**: #2ed573 (민트 그린)
- **Warning**: #FFD700 (골드)
- **Background**: #F8F8F8 (라이트 그레이)

### 타이포그래피
- **헤딩**: Segoe UI, bold
- **본문**: Segoe UI, regular
- **모바일 최적화**: 반응형 텍스트 크기

## � 향후 계획

### Phase 1: MVP 출시
- [x] 기본 UI/UX 완성
- [x] 성격 분석 테스트
- [x] 매칭 알고리즘 기초
- [ ] 사용자 인증 시스템
- [ ] 실시간 채팅

### Phase 2: AI 고도화
- [ ] 머신러닝 모델 개선
- [ ] 대화 패턴 분석
- [ ] 개인화 추천 시스템
- [ ] 음성/영상 기능

### Phase 3: 글로벌 확장
- [ ] 다국어 지원
- [ ] 글로벌 인증 시스템
- [ ] 지역별 맞춤 기능
- [ ] 오프라인 이벤트 연동

## 🤝 기여하기

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 연락처

프로젝트에 대한 문의나 제안이 있으시면 언제든 연락해주세요!

---

**TrueMatch AI - AI가 만나게 해주는 진짜 인연** ❤️
