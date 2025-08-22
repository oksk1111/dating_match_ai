#!/usr/bin/env python3
"""
TrueMatch AI - 웹 배포용 서버
로컬에서 웹 UI와 API를 함께 제공하는 통합 서버
"""

from flask import Flask, jsonify, request, send_from_directory, send_file
from flask_cors import CORS
import os
import sys
import json
from pathlib import Path

# 현재 디렉토리를 Python 경로에 추가
current_dir = Path(__file__).parent
sys.path.append(str(current_dir))

from figma_client import FigmaClient
from figma_design_generator import FigmaDesignGenerator
from advanced_figma_generator import AdvancedFigmaGenerator

app = Flask(__name__)
CORS(app)  # 모든 origin에서 접근 허용
figma_client = FigmaClient()

# 정적 파일 경로 설정
web_dir = current_dir.parent / "web"
docs_dir = current_dir.parent / "docs"

@app.route("/")
def index():
    """메인 웹 UI 제공"""
    try:
        if docs_dir.exists() and (docs_dir / "index.html").exists():
            return send_file(docs_dir / "index.html")
        elif web_dir.exists() and (web_dir / "index.html").exists():
            return send_file(web_dir / "index.html")
        else:
            return jsonify({
                "message": "TrueMatch AI - Figma Design Generator",
                "status": "running",
                "api_endpoints": [
                    "/design-summary",
                    "/complete-design-guide", 
                    "/design-system",
                    "/figma-instructions",
                    "/generate-design (POST)",
                    "/figma/<file_key>"
                ]
            })
    except Exception as e:
        return jsonify({"error": f"웹 UI 로드 실패: {str(e)}"}), 500

# API 엔드포인트들
@app.route("/figma/<file_key>", methods=["GET"])
def get_figma_file(file_key):
    try:
        data = figma_client.get_file(file_key)
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/generate-design", methods=["POST"])
def generate_design():
    try:
        generator = FigmaDesignGenerator(figma_client.token)
        design_data = generator.generate_design_json()
        return jsonify(design_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/design-summary", methods=["GET"])
def design_summary():
    try:
        generator = FigmaDesignGenerator(figma_client.token)
        screens = generator.create_frame_structure()
        return jsonify({"screens": screens})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/complete-design-guide", methods=["GET"])
def complete_design_guide():
    try:
        generator = AdvancedFigmaGenerator(figma_client.token)
        guide = generator.create_figma_design_guide()
        return jsonify(guide)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/design-system", methods=["GET"])
def design_system():
    try:
        generator = AdvancedFigmaGenerator(figma_client.token)
        guide = generator.create_figma_design_guide()
        return jsonify(guide["design_system"])
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/figma-instructions", methods=["GET"])
def figma_instructions():
    try:
        generator = AdvancedFigmaGenerator(figma_client.token)
        instructions = generator.generate_figma_instructions()
        return jsonify(instructions)
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/health", methods=["GET"])
def health_check():
    """서버 상태 확인"""
    return jsonify({
        "status": "healthy",
        "message": "TrueMatch AI Design Generator is running",
        "version": "1.0.0"
    })

# 에러 핸들러
@app.errorhandler(404)
def not_found(error):
    return jsonify({"error": "엔드포인트를 찾을 수 없습니다"}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({"error": "서버 내부 오류가 발생했습니다"}), 500

if __name__ == "__main__":
    print("🚀 TrueMatch AI Design Generator 서버 시작")
    print(f"📁 웹 파일 경로: {web_dir}")
    print(f"📁 문서 파일 경로: {docs_dir}")
    print("🌐 접속 URL:")
    print("   - 로컬: http://127.0.0.1:5000")
    print("   - 네트워크: http://0.0.0.0:5000")
    print("💡 API 엔드포인트:")
    print("   - /design-summary")
    print("   - /complete-design-guide")
    print("   - /design-system") 
    print("   - /figma-instructions")
    print("\n✨ 웹 브라우저에서 위 URL로 접속하여 확인하세요!")
    
    app.run(host="0.0.0.0", port=5000, debug=False)
