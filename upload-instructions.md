# GitHub 프로필 README 업로드 가이드

## 방법 1: GitHub 웹에서 직접 업로드

1. https://github.com/oksk1111/oksk1111 저장소로 이동
2. README.md 파일 클릭
3. 편집 버튼(연필 아이콘) 클릭
4. 생성된 `github-profile-README.md` 내용을 복사해서 붙여넣기
5. "Commit changes" 클릭

## 방법 2: Git 명령어로 업로드

```bash
# 1. 저장소 클론
git clone https://github.com/oksk1111/oksk1111.git
cd oksk1111

# 2. README.md 파일 복사
cp /home/sunkimin/workspace/dating_match/github-profile-README.md ./README.md

# 3. Git에 추가 및 커밋
git add README.md
git commit -m "Update profile README with LinkedIn information"

# 4. GitHub에 푸시
git push origin main
```

## 🔧 개인 정보 업데이트 필요 항목

LinkedIn 프로필을 참고하여 다음 부분을 수정해주세요:

### 1. 개인 정보
- 이메일 주소
- 실제 이름 (필요시)

### 2. 경력 사항
```markdown
**[실제 회사명] - [실제 직책]** `[실제 근무기간]`
- 실제 업무 내용
- 사용한 기술 스택
- 달성한 성과
```

### 3. 교육 배경
```markdown
**[실제 대학교명] - [실제 전공]** `[졸업년도]`
- 관련 과목 및 프로젝트
- 학업 성과
```

### 4. 추가 프로젝트
LinkedIn에 있는 다른 프로젝트들도 추가할 수 있습니다.

## ✨ 완료 후 확인

업로드 완료 후 https://github.com/oksk1111 에서 프로필이 업데이트된 것을 확인할 수 있습니다!