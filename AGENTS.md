# AGENTS.md

AI 코딩 도구(Claude Code, Antigravity, Codex 등)가 이 저장소에서 작업할 때 읽는 규칙이다. `CLAUDE.md`는 이 파일로 가는 심볼릭 링크이니 여기만 고친다.

GoViz 데스크톱 앱의 소개 사이트다. 실행 방법과 배포는 [README.md](README.md)에 있다.

## 데모

- `public/demo/`는 `scripts/update-demo.sh`가 만든다. 직접 고치지 않는다. 앱 화면을 바꾸려면 goviz 저장소에서 고치고 릴리스한 다음 다시 빌드한다.
- `scripts/demo/connect.js`가 앱의 Go 쪽(`window.go.main.App`, `window.runtime`)을 대신한다. 앱이 새 Go 함수를 부르게 되면 여기에도 넣어야 한다.
- 무엇을 보여 줄지는 주소의 `#예제,화면,언어`로 정한다. `components/demo.tsx`의 `SCENES`가 질문마다 하나씩 고른다.
- `scripts/demo/connect.css`는 앱의 class 이름(`.side`, `.bar`, `.caption` 등)에 기대고 있다. 데모를 갱신하면 휴대폰 너비에서도 본다.
- 앱의 그림은 마우스 휠을 가로챈다. 데모를 누르기 전에는 페이지가 스크롤되도록 `connect.js`가 막고 있다.

## 글

- `lib/i18n/en.ts`가 원본이고 `ko.ts`는 같은 모양이어야 한다.
- 버그 이야기의 줄 번호(24)와 고루틴 수(여섯)는 앱의 `leak` 예제에서 왔다. 예제가 바뀌면 같이 고친다.

## Git

- `main`에 직접 커밋하지 않고 브랜치와 PR을 쓴다. 커밋 메시지는 한국어다.
