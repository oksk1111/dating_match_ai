from flask import Flask, jsonify, request
from flask_cors import CORS
from figma_client import FigmaClient
from figma_design_generator import FigmaDesignGenerator
from advanced_figma_generator import AdvancedFigmaGenerator

app = Flask(__name__)
CORS(app)  # CORS 설정으로 웹에서 접근 가능하도록 함
figma_client = FigmaClient()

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

@app.route("/")
def index():
    return """
    <h1>TrueMatch AI - Figma Design Generator</h1>
    <p>MCP Server for automated UI/UX design generation</p>
    <h2>Available Endpoints:</h2>
    <ul>
        <li><a href="/design-summary">/design-summary</a> - 화면 구조 요약</li>
        <li><a href="/complete-design-guide">/complete-design-guide</a> - 완전한 디자인 가이드</li>
        <li><a href="/design-system">/design-system</a> - 디자인 시스템 (색상, 타이포그래피 등)</li>
        <li><a href="/figma-instructions">/figma-instructions</a> - Figma 구현 가이드</li>
        <li>/generate-design (POST) - 디자인 생성</li>
        <li>/figma/[file_key] - Figma 파일 데이터 가져오기</li>
    </ul>
    """

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
