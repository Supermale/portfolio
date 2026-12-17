# 웹 포트폴리오

HTML, CSS, JavaScript로 구성된 정적 웹 포트폴리오입니다.

## 파일 구조

- `index.html`: 첫 화면, 프로젝트 섹션, 역량과 연락처
- `data.js`: 프로젝트 설명, 참여 내용, 기간, 이미지와 링크
- `app.js`: 프로젝트 카드, 필터, 상세 화면과 이미지 확대
- `styles.css`: 디자인, 반응형 레이아웃과 인쇄 스타일
- `assets/`: 프로젝트 이미지, 글꼴, 아이콘과 글꼴 라이선스
- `.nojekyll`: GitHub Pages에서 정적 파일을 그대로 제공하기 위한 설정

## 로컬에서 보기

`index.html`을 브라우저에서 열면 됩니다. 로컬 서버를 이용하려면 이 폴더에서 다음 명령을 실행하고 `http://localhost:8000`에 접속합니다.

```bash
python -m http.server 8000
```

## 프로젝트 수정

`data.js`의 `portfolioData.projects`에서 프로젝트 내용을 수정합니다. `featured`, `websites`, `archive` 배열에서 각 목록의 순서를 조정할 수 있습니다.

첫 화면과 고정 섹션의 문구는 `index.html`, 카드 태그와 표시 동작은 `app.js`, 색상과 배치는 `styles.css`에서 수정합니다. 이미지를 바꿀 때는 `assets/`의 파일명과 참조 경로를 함께 확인합니다.

## GitHub Pages

이 폴더의 파일을 저장소 최상위에 두고 `main` 브랜치에 올립니다. `index.html`이 저장소 루트에 있어야 합니다.

저장소의 **Settings → Pages**에서 다음과 같이 설정합니다.

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/(root)**

설정을 저장하면 GitHub Pages가 정적 사이트를 게시합니다.
