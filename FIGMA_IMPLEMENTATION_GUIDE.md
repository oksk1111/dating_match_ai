# TrueMatch AI - Figma 디자인 구현 가이드

## 🎯 프로젝트 개요
AI 기반 개인화 성향 분석과 글로벌 신원 인증 기능을 결합한 차세대 데이팅 앱 UI/UX 디자인

## 📱 화면 구성 (총 9개 화면)
1. **온보딩** - 앱 소개 및 시작
2. **회원가입** - 기본 정보 입력
3. **신원인증** - 다층적 신원 확인
4. **AI 성향분석** - 개인 성향 테스트
5. **프로필 설정** - 상세 프로필 완성
6. **메인 매칭** - 스와이프 기반 매칭
7. **채팅 목록** - 매치된 상대방 목록
8. **채팅 상세** - 실시간 대화
9. **AI 성향 결과** - 분석 결과 및 궁합도

## 🎨 디자인 시스템

### 색상 팔레트
```
Primary Colors:
- Main: #FF6B6B (메인 핑크)
- Light: #FF8E8E 
- Dark: #E85555

Secondary Colors:
- Main: #4ECDC4 (민트)
- Light: #7FDBD5
- Dark: #3ABAB1

Neutral Colors:
- White: #FFFFFF
- Gray-100: #F8F9FA
- Gray-300: #DEE2E6
- Gray-500: #6C757D
- Gray-700: #495057
- Gray-900: #2C3E50

Accent Colors:
- Yellow: #FFE66D
- Green: #06D6A0
- Purple: #8B5CF6
```

### 타이포그래피
```
H1: 32px, Bold, 1.2 line-height
H2: 24px, Semibold, 1.3 line-height
H3: 20px, Medium, 1.4 line-height
Body: 16px, Regular, 1.5 line-height
Caption: 14px, Regular, 1.4 line-height
Small: 12px, Regular, 1.3 line-height
```

### 간격 시스템
```
XS: 4px
SM: 8px
MD: 16px
LG: 24px
XL: 32px
XXL: 48px
```

## 📐 Figma 설정 단계

### 1. 초기 설정
1. 새 Figma 파일 생성: "TrueMatch AI - Dating App"
2. 아트보드 크기: **375 x 812px** (iPhone 13 Pro 기준)
3. 그리드 설정: 8px 베이스라인 그리드

### 2. 스타일 시스템 구축
1. **Color Styles 생성**
   - Primary/Main, Primary/Light, Primary/Dark
   - Secondary/Main, Secondary/Light, Secondary/Dark  
   - Neutral 색상 전체
   - Accent 색상 전체

2. **Text Styles 생성**
   - H1, H2, H3, Body, Caption, Small
   - 각각 Regular, Medium, Semibold, Bold 버전

### 3. 컴포넌트 라이브러리 구축

#### 버튼 컴포넌트
- **Primary Button**: #FF6B6B 배경, 흰색 텍스트, 25px border-radius
- **Secondary Button**: 투명 배경, #FF6B6B 텍스트/보더
- **Ghost Button**: 완전 투명, 그레이 텍스트

#### 카드 컴포넌트
- **Profile Card**: 흰색 배경, 20px border-radius, 카드 그림자
- **Chat Item**: 흰색 배경, 하단 보더, 70px 최소 높이

#### 입력 컴포넌트
- **Text Field**: #F8F9FA 배경, 12px border-radius, 16px 패딩
- **Search Bar**: 둥근 모서리, 검색 아이콘 포함

#### 뱃지 컴포넌트
- **Verified Badge**: #06D6A0 배경, 흰색 텍스트, 완전 둥근 모서리
- **Premium Badge**: #FFE66D 배경, 다크 텍스트

## 🖼️ 화면별 구현 가이드

### 01. 온보딩 화면
```
레이아웃 구성:
- 로고 (중앙, y:180): "TrueMatch AI"
- 태그라인 (중앙, y:230): "AI가 찾아주는 진짜 인연"
- 히어로 이미지 (중앙, y:350): 280x200px 일러스트
- 시작 버튼 (중앙, y:650): 300x50px Primary Button
- 로그인 링크 (중앙, y:720): Ghost Button
```

### 02. 회원가입 화면
```
레이아웃 구성:
- 헤더 (중앙, y:80): "프로필 생성"
- 진행바 (중앙, y:110): 25% 진행, 300px 너비
- 프로필 사진 영역 (중앙, y:180): 120x120px 원형, 점선 보더
- 이름 입력 (중앙, y:320): 300x50px Text Field
- 나이 입력 (중앙, y:390): 300x50px Text Field
- 신원인증 카드 (중앙, y:470): 300x100px 안내 카드
- 계속하기 버튼 (중앙, y:650): 300x50px Primary Button
```

### 06. 메인 매칭 화면
```
레이아웃 구성:
- 상단 헤더 (0,0): 375x80px, "TrueMatch" 로고, 설정 아이콘
- 프로필 카드 (중앙, y:150): 320x500px
  * 프로필 사진: 320x350px (카드 상단)
  * 이름/나이: "김민지, 25" (y:370)
  * 인증 뱃지: "인증완료" (y:405)
  * 궁합도: "궁합도: 94%" Primary 색상 (y:430)
  * 위치/직업: "서울 강남구 • 디자이너" (y:455)
- 액션 버튼 (중앙, y:680): 
  * 거부(X), 슈퍼라이크(별), 좋아요(하트)
```

### 07. 채팅 목록 화면
```
레이아웃 구성:
- 헤더 (0,0): 375x120px
  * 제목: "메시지" (x:20, y:55)
  * 검색바: 335x40px (중앙, y:85)
- 채팅 목록 (0,120): 전체 너비
  * 각 아이템: 375x70px Chat Item
  * 프로필 사진: 50x50px (x:16, y:10)
  * 이름: Body/Semibold (x:80, y:15)
  * 마지막 메시지: Caption (x:80, y:35)
  * 시간: Small (x:320, y:15)
  * 읽지 않음 뱃지: Primary 색상 (x:320, y:40)
```

## 🔗 프로토타이핑 플로우

### 주요 사용자 여정
1. **온보딩 플로우**: 온보딩 → 회원가입 → 신원인증 → 성향분석 → 프로필설정 → 메인화면
2. **매칭 플로우**: 메인화면 → 채팅목록 → 채팅상세
3. **분석 플로우**: 메인화면 → AI분석결과

### 인터랙션 가이드
- **버튼 호버**: 투명도 80% + 살짝 확대
- **카드 스와이프**: 좌우 드래그 애니메이션
- **페이지 전환**: 0.3초 슬라이드 애니메이션
- **로딩 상태**: Primary 색상 스피너

## 📚 추가 리소스

### 아이콘
- Feather Icons 또는 Heroicons 사용 권장
- 24x24px 기본 크기, Primary/Secondary 색상 적용

### 이미지
- 프로필 사진: 1:1 비율, 원형 크롭
- 일러스트: Undraw 또는 유사한 플랫 디자인 스타일

### 애니메이션
- Ease-out 곡선 사용
- 0.2-0.3초 지속시간
- 마이크로 인터랙션 중심

## 🚀 최종 체크리스트
- [ ] 모든 색상이 디자인 시스템을 따르는가?
- [ ] 텍스트 스타일이 일관성 있게 적용되었는가?
- [ ] 컴포넌트가 재사용 가능하게 구성되었는가?
- [ ] 모바일 반응형 디자인이 고려되었는가?
- [ ] 접근성 가이드라인(대비, 터치 영역)을 준수하는가?
- [ ] 프로토타이핑이 완료되었는가?

---

**🎨 이 가이드를 참조하여 Figma에서 TrueMatch AI 앱의 완전한 UI/UX 디자인을 구현하세요!**
