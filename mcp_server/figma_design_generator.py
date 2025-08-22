import requests
import json
import os

class FigmaDesignGenerator:
    def __init__(self, token, file_key=None):
        self.token = token
        self.base_url = "https://api.figma.com/v1"
        self.headers = {"X-Figma-Token": self.token}
        self.file_key = file_key
    
    def create_file(self, name="TrueMatch AI - Dating App"):
        """새 Figma 파일 생성 (API 제한으로 실제 파일 생성 불가, 기존 파일 사용)"""
        # Figma API는 파일 생성 기능을 제공하지 않음
        # 대신 기존 파일에 프레임을 추가하는 방식으로 진행
        print(f"파일 '{name}' 디자인을 생성합니다.")
        
    def create_frame_structure(self):
        """앱 화면 프레임 구조 정의"""
        screens = {
            "onboarding": {
                "name": "01. 온보딩",
                "width": 375,
                "height": 812,
                "components": ["로고", "시작하기 버튼", "로그인 링크"]
            },
            "signup": {
                "name": "02. 회원가입",
                "width": 375, 
                "height": 812,
                "components": ["프로필 사진", "기본정보 입력", "신원인증 선택", "성향테스트 버튼"]
            },
            "identity_verification": {
                "name": "03. 신원인증",
                "width": 375,
                "height": 812,
                "components": ["인증단계 표시", "신분증 촬영", "얼굴인식", "직업인증 옵션"]
            },
            "personality_test": {
                "name": "04. AI 성향분석",
                "width": 375,
                "height": 812,
                "components": ["진행바", "질문 카드", "답변 버튼", "건너뛰기"]
            },
            "profile_setup": {
                "name": "05. 프로필 설정",
                "width": 375,
                "height": 812,
                "components": ["사진 업로드", "자기소개", "관심사 태그", "인증뱃지"]
            },
            "main_swipe": {
                "name": "06. 메인 (매칭)",
                "width": 375,
                "height": 812,
                "components": ["카드 스택", "프로필 사진", "기본정보", "궁합도", "액션버튼"]
            },
            "chat_list": {
                "name": "07. 채팅 목록",
                "width": 375,
                "height": 812,
                "components": ["헤더", "검색바", "채팅방 리스트", "하단 네비게이션"]
            },
            "chat_detail": {
                "name": "08. 채팅 상세",
                "width": 375,
                "height": 812,
                "components": ["상대방 정보", "메시지 목록", "AI 추천 메시지", "입력창"]
            },
            "ai_analysis": {
                "name": "09. AI 성향 결과",
                "width": 375,
                "height": 812,
                "components": ["성향 그래프", "궁합 분석", "개선 제안", "공유 버튼"]
            }
        }
        return screens
    
    def generate_ui_components(self, screen_type, components):
        """UI 컴포넌트 생성 로직"""
        ui_elements = []
        
        # 기본 색상 팔레트 (데이팅 앱)
        colors = {
            "primary": "#FF6B6B",     # 메인 핑크
            "secondary": "#4ECDC4",   # 민트
            "background": "#FFFFFF",  # 흰색
            "text": "#2C3E50",        # 다크 그레이
            "accent": "#FFE66D"       # 노란색
        }
        
        for component in components:
            if component == "로고":
                ui_elements.append({
                    "type": "text",
                    "content": "TrueMatch AI",
                    "style": {"fontSize": 32, "color": colors["primary"], "fontWeight": "bold"},
                    "position": {"x": 187, "y": 200}
                })
            
            elif component == "시작하기 버튼":
                ui_elements.append({
                    "type": "button", 
                    "content": "시작하기",
                    "style": {"backgroundColor": colors["primary"], "color": "white", "borderRadius": 25},
                    "size": {"width": 300, "height": 50},
                    "position": {"x": 37, "y": 650}
                })
            
            elif component == "프로필 사진":
                ui_elements.append({
                    "type": "circle",
                    "style": {"backgroundColor": colors["secondary"], "border": "2px solid #ddd"},
                    "size": {"width": 120, "height": 120},
                    "position": {"x": 127, "y": 150}
                })
            
            elif component == "카드 스택":
                ui_elements.append({
                    "type": "card",
                    "style": {"backgroundColor": "white", "borderRadius": 20, "shadow": "0 8px 32px rgba(0,0,0,0.1)"},
                    "size": {"width": 320, "height": 500},
                    "position": {"x": 27, "y": 150}
                })
            
            elif component == "채팅방 리스트":
                for i in range(5):
                    ui_elements.append({
                        "type": "list_item",
                        "content": f"매치 {i+1}",
                        "style": {"backgroundColor": "white", "borderBottom": "1px solid #f0f0f0"},
                        "size": {"width": 343, "height": 70},
                        "position": {"x": 16, "y": 180 + i * 70}
                    })
        
        return ui_elements
    
    def generate_design_json(self):
        """전체 디자인을 JSON 형태로 생성"""
        screens = self.create_frame_structure()
        design_data = {"screens": []}
        
        for screen_id, screen_info in screens.items():
            ui_elements = self.generate_ui_components(screen_id, screen_info["components"])
            
            screen_data = {
                "id": screen_id,
                "name": screen_info["name"],
                "dimensions": {
                    "width": screen_info["width"],
                    "height": screen_info["height"]
                },
                "elements": ui_elements
            }
            design_data["screens"].append(screen_data)
        
        return design_data
    
    def save_design_spec(self, filename="truematch_design_spec.json"):
        """디자인 스펙을 JSON 파일로 저장"""
        design_data = self.generate_design_json()
        
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(design_data, f, ensure_ascii=False, indent=2)
        
        print(f"디자인 스펙이 '{filename}'에 저장되었습니다.")
        return design_data
    
    def print_design_summary(self):
        """디자인 요약 출력"""
        screens = self.create_frame_structure()
        
        print("=== TrueMatch AI 앱 디자인 구조 ===")
        print()
        
        for screen_id, screen_info in screens.items():
            print(f"📱 {screen_info['name']}")
            print(f"   크기: {screen_info['width']}x{screen_info['height']}px")
            print(f"   구성요소: {', '.join(screen_info['components'])}")
            print()
        
        print("🎨 주요 색상 팔레트:")
        print("   - 메인: #FF6B6B (핑크)")
        print("   - 보조: #4ECDC4 (민트)")
        print("   - 배경: #FFFFFF (흰색)")
        print("   - 텍스트: #2C3E50 (다크 그레이)")
        print("   - 액센트: #FFE66D (노란색)")

# 사용 예제
if __name__ == "__main__":
    # Figma 토큰 설정
    FIGMA_TOKEN = os.getenv('FIGMA_TOKEN', 'your-figma-token-here')
    
    # 디자인 생성기 초기화
    generator = FigmaDesignGenerator(FIGMA_TOKEN)
    
    # 디자인 요약 출력
    generator.print_design_summary()
    
    # 디자인 스펙 파일 생성
    design_data = generator.save_design_spec()
    
    print("\n✅ TrueMatch AI 앱 UI/UX 디자인이 생성되었습니다!")
    print("📋 다음 단계:")
    print("1. 생성된 JSON 파일을 확인하여 디자인 스펙을 검토하세요")
    print("2. Figma에서 수동으로 프레임을 생성하고 위 스펙을 참조하여 디자인하세요")
    print("3. 필요한 경우 색상이나 컴포넌트를 조정하세요")
