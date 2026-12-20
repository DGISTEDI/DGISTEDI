# EDI Lab. @ DGIST — Homepage

Electrochemical Device Interfaces Lab. (H. Kwon group, DGIST) 홈페이지입니다.
HTML/CSS/JS로만 된 정적 사이트라서 GitHub Pages에 그대로 올리면 됩니다.

## GitHub Pages로 공개하기

1. GitHub에서 새 저장소(repository)를 만듭니다. 예: `edilab` (Public)
2. 저장소 화면에서 **Add file > Upload files**를 누르고, 이 폴더 안의 파일과 폴더를 모두 끌어다 놓은 뒤 **Commit changes**를 누릅니다.
   - `index.html`이 저장소 맨 위(루트)에 있어야 합니다.
3. 저장소의 **Settings > Pages**로 갑니다.
4. **Build and deployment**에서 Source를 **Deploy from a branch**, Branch를 **main** / **/(root)**로 고르고 **Save**를 누릅니다.
5. 1~2분 뒤 같은 화면 위쪽에 주소가 나타납니다. 예: `https://<아이디>.github.io/edilab/`

## 수정본 올리기

바뀐 파일만 다시 **Upload files**로 올리면(같은 이름은 덮어쓰기) 1~2분 뒤 사이트에 반영됩니다.

## 구성

- `index.html` Home · `research.html` · `team.html` · `publications.html` · `lab-life.html` · `resources.html` · `join-us.html`
- `css/style.css` 기본 스타일, `css/theme-navy.css` 네이비 테마와 추가 섹션, `css/lab-life.css`
- `js/main.js` 슬라이드, 논문 연도 필터, 모바일 메뉴
- `assets/`, `images/` 이미지

## 한국어 / English 전환

- 모든 페이지 오른쪽 위 **KR | EN** 버튼으로 언어를 바꿉니다. 기본은 한국어이고, 고른 언어는 방문자 브라우저에 기억됩니다.
- 문구는 `<span lang="en">…</span><span lang="ko">…</span>`처럼 영어와 한국어가 짝으로 들어 있습니다. 한쪽을 고칠 때 짝도 함께 고쳐 주세요.
- 논문 제목, 사람 이름, 이메일처럼 짝이 없는 글자는 두 언어에서 똑같이 보입니다.
