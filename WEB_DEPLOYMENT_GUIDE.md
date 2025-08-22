# TrueMatch AI 웹 배포 가이드

## 🌐 웹에서 접근하는 방법

### 1. 로컬 웹 서버 접근 (현재 실행 중)
- **메인 URL**: http://127.0.0.1:5000
- **네트워크 접근**: http://192.168.1.3:5000 (같은 네트워크에서)

### 2. GitHub Pages 무료 호스팅 설정

#### 단계별 가이드:

1. **GitHub 저장소 생성**
   ```bash
   git init
   git add .
   git commit -m "TrueMatch AI Design Generator"
   git branch -M main
   git remote add origin https://github.com/[사용자명]/dating_match.git
   git push -u origin main
   ```

2. **GitHub Pages 활성화**
   - GitHub 저장소 → Settings → Pages
   - Source: "Deploy from a branch" 선택
   - Branch: "main" 선택, Folder: "/docs" 선택
   - Save 클릭

3. **웹사이트 URL**
   - `https://[사용자명].github.io/dating_match/`

### 3. Netlify를 통한 배포 (추천)

1. **Netlify 접속**: https://netlify.com
2. **GitHub 연동**: "New site from Git" → GitHub 선택
3. **저장소 선택**: dating_match 저장소 선택
4. **설정**:
   - Build command: (비워두기)
   - Publish directory: `docs`
5. **Deploy** 클릭

### 4. Vercel을 통한 배포

1. **Vercel 접속**: https://vercel.com
2. **GitHub 연동**: "Import Git Repository"
3. **저장소 선택**: dating_match 저장소 선택
4. **설정**:
   - Framework Preset: "Other"
   - Root Directory: `docs`
5. **Deploy** 클릭

## 🚀 현재 실행 상태

✅ **로컬 서버 실행 중**
- URL: http://127.0.0.1:5000
- API 엔드포인트 모두 활성화
- CORS 설정 완료 (웹에서 접근 가능)

✅ **웹 UI 생성 완료**
- 파일: `docs/index.html`
- 반응형 디자인
- 인터랙티브 API 테스트 기능

## 📱 모바일 접근

### 같은 WiFi 네트워크에서:
- **URL**: http://192.168.1.3:5000
- 스마트폰, 태블릿에서 직접 접근 가능

### 포트 포워딩 설정 (공개 접근):
1. 공유기 관리페이지 접속
2. 포트 포워딩 설정
3. 내부 IP: 192.168.1.3, 포트: 5000
4. 외부 포트: 5000 (또는 원하는 포트)
5. 공인 IP로 접근 가능

## 🔧 추가 설정

### 도메인 연결:
- 무료 도메인: Freenom, GitHub Pages 기본 도메인
- 유료 도메인: GoDaddy, Namecheap 등에서 구매 후 연결

### HTTPS 설정:
- GitHub Pages: 자동 HTTPS 제공
- Netlify/Vercel: 자동 HTTPS 제공
- 로컬 서버: Let's Encrypt 인증서 설정

## 🎯 권장 방법

**즉시 웹 공개**: Netlify 또는 Vercel 사용 (가장 간단하고 빠름)
**장기 운영**: GitHub Pages + 커스텀 도메인
**개발/테스트**: 현재 로컬 서버 (http://127.0.0.1:5000)

---

🌟 **현재 상태**: 모든 설정이 완료되어 웹에서 바로 접근 가능합니다!
