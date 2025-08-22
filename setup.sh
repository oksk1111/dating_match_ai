#!/bin/bash

echo "🚀 TrueMatch AI 설치를 시작합니다..."

# 현재 디렉토리 확인
if [ ! -f "README.md" ]; then
    echo "❌ 프로젝트 루트 디렉토리에서 실행해주세요."
    exit 1
fi

echo "📱 모바일 앱 의존성 설치 중..."
cd mobile
if [ ! -f "package.json" ]; then
    echo "❌ mobile/package.json 파일을 찾을 수 없습니다."
    exit 1
fi

# Node.js 의존성 설치
npm install

echo "🐍 Python MCP 서버 설정 중..."
cd ../mcp_server

# Python 가상환경 생성
if [ ! -d "../.venv" ]; then
    echo "📦 Python 가상환경 생성 중..."
    python -m venv ../.venv
fi

# 가상환경 활성화
source ../.venv/bin/activate

# Python 의존성 설치
if [ -f "requirements.txt" ]; then
    pip install -r requirements.txt
else
    echo "⚠️  requirements.txt를 찾을 수 없어 기본 패키지만 설치합니다."
    pip install flask requests
fi

cd ..

echo "✅ 설치 완료!"
echo ""
echo "🎯 실행 방법:"
echo "1. 웹 버전 실행:"
echo "   cd web && python -m http.server 8000"
echo "   브라우저에서 http://localhost:8000/truematch.html 접속"
echo ""
echo "2. 모바일 앱 실행 (개발 환경 필요):"
echo "   cd mobile && npm start"
echo ""
echo "3. MCP 서버 실행:"
echo "   source .venv/bin/activate && cd mcp_server && python main.py"
echo ""
echo "📖 자세한 내용은 README.md를 참고하세요!"
