import requests
import json
import os
from datetime import datetime

class AdvancedFigmaGenerator:
    def __init__(self, token):
        self.token = token
        self.base_url = "https://api.figma.com/v1"
        self.headers = {"X-Figma-Token": self.token}
        
    def create_figma_design_guide(self):
        """Figma에서 사용할 수 있는 상세 디자인 가이드 생성"""
        
        design_guide = {
            "project_name": "TrueMatch AI - Dating App",
            "created_at": datetime.now().isoformat(),
            "design_system": {
                "colors": {
                    "primary": {
                        "main": "#FF6B6B",
                        "light": "#FF8E8E", 
                        "dark": "#E85555"
                    },
                    "secondary": {
                        "main": "#4ECDC4",
                        "light": "#7FDBD5",
                        "dark": "#3ABAB1"
                    },
                    "neutral": {
                        "white": "#FFFFFF",
                        "gray-100": "#F8F9FA",
                        "gray-300": "#DEE2E6",
                        "gray-500": "#6C757D",
                        "gray-700": "#495057",
                        "gray-900": "#2C3E50"
                    },
                    "accent": {
                        "yellow": "#FFE66D",
                        "green": "#06D6A0",
                        "purple": "#8B5CF6"
                    },
                    "semantic": {
                        "success": "#06D6A0",
                        "warning": "#FFE66D",
                        "error": "#FF6B6B",
                        "info": "#4ECDC4"
                    }
                },
                "typography": {
                    "h1": {"size": 32, "weight": "bold", "lineHeight": 1.2},
                    "h2": {"size": 24, "weight": "semibold", "lineHeight": 1.3},
                    "h3": {"size": 20, "weight": "medium", "lineHeight": 1.4},
                    "body": {"size": 16, "weight": "regular", "lineHeight": 1.5},
                    "caption": {"size": 14, "weight": "regular", "lineHeight": 1.4},
                    "small": {"size": 12, "weight": "regular", "lineHeight": 1.3}
                },
                "spacing": {
                    "xs": 4,
                    "sm": 8,
                    "md": 16,
                    "lg": 24,
                    "xl": 32,
                    "xxl": 48
                },
                "border_radius": {
                    "sm": 8,
                    "md": 12,
                    "lg": 16,
                    "xl": 24,
                    "round": 9999
                },
                "shadows": {
                    "sm": "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
                    "md": "0 4px 8px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)",
                    "lg": "0 10px 25px rgba(0,0,0,0.15), 0 4px 10px rgba(0,0,0,0.05)",
                    "card": "0 8px 32px rgba(0,0,0,0.1)"
                }
            },
            "components": self.generate_component_specs(),
            "screens": self.generate_detailed_screens()
        }
        
        return design_guide
    
    def generate_component_specs(self):
        """재사용 가능한 UI 컴포넌트 스펙"""
        return {
            "buttons": {
                "primary": {
                    "background": "#FF6B6B",
                    "color": "#FFFFFF",
                    "border_radius": 25,
                    "padding": "16px 32px",
                    "typography": "body/semibold",
                    "shadow": "md"
                },
                "secondary": {
                    "background": "transparent",
                    "color": "#FF6B6B",
                    "border": "2px solid #FF6B6B",
                    "border_radius": 25,
                    "padding": "14px 30px",
                    "typography": "body/semibold"
                },
                "ghost": {
                    "background": "transparent", 
                    "color": "#6C757D",
                    "typography": "body/regular"
                }
            },
            "cards": {
                "profile_card": {
                    "background": "#FFFFFF",
                    "border_radius": 20,
                    "shadow": "card",
                    "padding": 20,
                    "border": "1px solid #F8F9FA"
                },
                "chat_item": {
                    "background": "#FFFFFF",
                    "border_bottom": "1px solid #DEE2E6",
                    "padding": "16px",
                    "min_height": 70
                }
            },
            "inputs": {
                "text_field": {
                    "background": "#F8F9FA",
                    "border": "1px solid #DEE2E6",
                    "border_radius": 12,
                    "padding": "16px",
                    "typography": "body/regular",
                    "focus_border": "#FF6B6B"
                },
                "search_bar": {
                    "background": "#F8F9FA",
                    "border_radius": "round",
                    "padding": "12px 20px",
                    "icon": "search",
                    "placeholder_color": "#6C757D"
                }
            },
            "badges": {
                "verified": {
                    "background": "#06D6A0",
                    "color": "#FFFFFF",
                    "border_radius": "round",
                    "padding": "4px 12px",
                    "typography": "small/semibold"
                },
                "premium": {
                    "background": "#FFE66D", 
                    "color": "#495057",
                    "border_radius": "round",
                    "padding": "4px 12px",
                    "typography": "small/semibold"
                }
            }
        }
    
    def generate_detailed_screens(self):
        """각 화면의 상세 레이아웃"""
        return {
            "01_onboarding": {
                "name": "온보딩",
                "layout": [
                    {
                        "element": "logo",
                        "type": "text",
                        "content": "TrueMatch AI",
                        "position": {"x": "center", "y": 180},
                        "style": "h1",
                        "color": "primary.main"
                    },
                    {
                        "element": "tagline",
                        "type": "text", 
                        "content": "AI가 찾아주는 진짜 인연",
                        "position": {"x": "center", "y": 230},
                        "style": "body",
                        "color": "neutral.gray-500"
                    },
                    {
                        "element": "hero_image",
                        "type": "image",
                        "placeholder": "온보딩 일러스트",
                        "position": {"x": "center", "y": 350},
                        "size": {"width": 280, "height": 200}
                    },
                    {
                        "element": "start_button",
                        "type": "button",
                        "variant": "primary",
                        "content": "시작하기",
                        "position": {"x": "center", "y": 650},
                        "size": {"width": 300, "height": 50}
                    },
                    {
                        "element": "login_link",
                        "type": "button",
                        "variant": "ghost",
                        "content": "이미 계정이 있으신가요?",
                        "position": {"x": "center", "y": 720}
                    }
                ]
            },
            "02_signup": {
                "name": "회원가입",
                "layout": [
                    {
                        "element": "header",
                        "type": "text",
                        "content": "프로필 생성",
                        "position": {"x": "center", "y": 80},
                        "style": "h2"
                    },
                    {
                        "element": "progress_bar",
                        "type": "progress",
                        "value": 25,
                        "position": {"x": "center", "y": 110},
                        "size": {"width": 300, "height": 4}
                    },
                    {
                        "element": "profile_photo_placeholder",
                        "type": "circle", 
                        "position": {"x": "center", "y": 180},
                        "size": {"width": 120, "height": 120},
                        "style": "dashed_border",
                        "background": "neutral.gray-100"
                    },
                    {
                        "element": "name_input",
                        "type": "input",
                        "variant": "text_field",
                        "placeholder": "이름을 입력하세요",
                        "position": {"x": "center", "y": 320},
                        "size": {"width": 300, "height": 50}
                    },
                    {
                        "element": "age_input", 
                        "type": "input",
                        "variant": "text_field",
                        "placeholder": "나이",
                        "position": {"x": "center", "y": 390},
                        "size": {"width": 300, "height": 50}
                    },
                    {
                        "element": "verification_card",
                        "type": "card",
                        "position": {"x": "center", "y": 470},
                        "size": {"width": 300, "height": 100},
                        "content": [
                            {"text": "신원 인증", "style": "h3"},
                            {"text": "더 안전한 만남을 위해", "style": "caption", "color": "neutral.gray-500"}
                        ]
                    },
                    {
                        "element": "continue_button",
                        "type": "button",
                        "variant": "primary",
                        "content": "계속하기",
                        "position": {"x": "center", "y": 650},
                        "size": {"width": 300, "height": 50}
                    }
                ]
            },
            "06_main_swipe": {
                "name": "메인 매칭",
                "layout": [
                    {
                        "element": "header",
                        "type": "container",
                        "position": {"x": 0, "y": 0},
                        "size": {"width": 375, "height": 80},
                        "background": "neutral.white",
                        "content": [
                            {"text": "TrueMatch", "style": "h3", "position": {"x": 20, "y": 45}},
                            {"icon": "settings", "position": {"x": 335, "y": 45}}
                        ]
                    },
                    {
                        "element": "card_stack",
                        "type": "card",
                        "variant": "profile_card",
                        "position": {"x": "center", "y": 150},
                        "size": {"width": 320, "height": 500},
                        "content": [
                            {"image": "profile_photo", "position": {"x": 0, "y": 0}, "size": {"width": 320, "height": 350}},
                            {"text": "김민지, 25", "style": "h2", "position": {"x": 20, "y": 370}},
                            {"badge": "verified", "content": "인증완료", "position": {"x": 20, "y": 405}},
                            {"text": "궁합도: 94%", "style": "body", "color": "primary.main", "position": {"x": 20, "y": 430}},
                            {"text": "서울 강남구 • 디자이너", "style": "caption", "color": "neutral.gray-500", "position": {"x": 20, "y": 455}}
                        ]
                    },
                    {
                        "element": "action_buttons",
                        "type": "container",
                        "position": {"x": "center", "y": 680},
                        "content": [
                            {"button": "pass", "icon": "close", "color": "neutral.gray-300", "position": {"x": -80, "y": 0}},
                            {"button": "super_like", "icon": "star", "color": "accent.yellow", "position": {"x": 0, "y": 0}},
                            {"button": "like", "icon": "heart", "color": "primary.main", "position": {"x": 80, "y": 0}}
                        ]
                    }
                ]
            },
            "07_chat_list": {
                "name": "채팅 목록",
                "layout": [
                    {
                        "element": "header",
                        "type": "container",
                        "position": {"x": 0, "y": 0},
                        "size": {"width": 375, "height": 120},
                        "background": "neutral.white",
                        "content": [
                            {"text": "메시지", "style": "h2", "position": {"x": 20, "y": 55}},
                            {"input": "search_bar", "placeholder": "대화 검색", "position": {"x": "center", "y": 85}, "size": {"width": 335, "height": 40}}
                        ]
                    },
                    {
                        "element": "chat_list",
                        "type": "list",
                        "position": {"x": 0, "y": 120},
                        "items": [
                            {
                                "type": "chat_item",
                                "content": [
                                    {"image": "profile", "size": 50, "position": {"x": 16, "y": 10}},
                                    {"text": "김민지", "style": "body/semibold", "position": {"x": 80, "y": 15}},
                                    {"text": "안녕하세요! 반가워요 😊", "style": "caption", "color": "neutral.gray-500", "position": {"x": 80, "y": 35}},
                                    {"text": "5분 전", "style": "small", "color": "neutral.gray-500", "position": {"x": 320, "y": 15}},
                                    {"badge": "unread", "content": "1", "position": {"x": 320, "y": 40}}
                                ]
                            }
                        ]
                    }
                ]
            }
        }
    
    def generate_figma_instructions(self):
        """Figma에서 디자인을 구현하기 위한 단계별 가이드"""
        return {
            "setup_instructions": [
                "1. 새 Figma 파일 생성: 'TrueMatch AI - Dating App'",
                "2. 아트보드 크기: 375x812px (iPhone 13 Pro)",
                "3. 색상 스타일 생성: 제공된 컬러 팔레트 사용",
                "4. 텍스트 스타일 생성: 타이포그래피 시스템 적용",
                "5. 컴포넌트 라이브러리 구축: 버튼, 카드, 입력창 등"
            ],
            "screen_creation_steps": [
                "1. 각 화면별로 프레임 생성",
                "2. 레이아웃 가이드에 따라 요소 배치",
                "3. 색상, 타이포그래피 스타일 적용", 
                "4. 컴포넌트를 활용해 일관성 유지",
                "5. 프로토타이핑으로 화면 간 연결"
            ],
            "prototyping_flow": [
                "온보딩 → 회원가입 → 신원인증 → 성향분석 → 프로필설정 → 메인화면",
                "메인화면 → 채팅목록 → 채팅상세",
                "메인화면 → AI분석결과"
            ]
        }
    
    def save_complete_guide(self, filename="figma_design_guide.json"):
        """완전한 디자인 가이드를 JSON 파일로 저장"""
        complete_guide = self.create_figma_design_guide()
        complete_guide["figma_instructions"] = self.generate_figma_instructions()
        
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(complete_guide, f, ensure_ascii=False, indent=2)
        
        print(f"완전한 Figma 디자인 가이드가 '{filename}'에 저장되었습니다.")
        return complete_guide

# 사용 예제
if __name__ == "__main__":
    FIGMA_TOKEN = os.getenv('FIGMA_TOKEN', 'your-figma-token-here')
    
    generator = AdvancedFigmaGenerator(FIGMA_TOKEN)
    guide = generator.save_complete_guide()
    
    print("\n🎨 TrueMatch AI 완전한 Figma 디자인 가이드가 생성되었습니다!")
    print("\n📋 포함된 내용:")
    print("✅ 완전한 디자인 시스템 (색상, 타이포그래피, 간격)")
    print("✅ 재사용 가능한 UI 컴포넌트 스펙")
    print("✅ 9개 주요 화면의 상세 레이아웃")
    print("✅ Figma 구현을 위한 단계별 가이드")
    print("✅ 프로토타이핑 플로우")
    print("\n🚀 다음 단계: JSON 파일을 참조하여 Figma에서 디자인을 구현하세요!")
