# goviz.advenoh.pe.kr

[GoViz](https://github.com/kenshin579/goviz) 소개 사이트입니다. GoViz는 Go 실행 기록(trace)을 사건 하나씩 다시 보여 주는 데스크톱 앱입니다.

- **주소:** https://goviz.advenoh.pe.kr (영어 `/`, 한국어 `/ko/`)
- **배포:** Cloudflare Workers 정적 자산

첫 화면의 데모는 영상이 아니라 GoViz의 실제 화면입니다. 릴리스에서 빌드한 결과가 `public/demo/`에 들어 있습니다.

## 개발

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # 타입 검사
npm run build    # 정적 빌드 → out/
npm run start    # 빌드 결과 보기
```

Next.js 16(정적 내보내기), React 19, TypeScript로 만들었습니다. 스타일은 `app/globals.css` 한 파일입니다.

## GoViz 새 버전이 나오면

```bash
scripts/update-demo.sh v0.3.0   # 릴리스 태그에서 데모를 다시 빌드한다 (Go, Node.js 필요)
scripts/update-images.sh        # 화면 그림을 다시 찍는다 (Chrome, python3, cwebp 필요)
```

데모에서 네 화면이 다 재생되는지 보고, 바뀐 파일을 커밋합니다. 지금 들어 있는 버전은 `public/demo/version.txt`에 있습니다.

## 언어

- 문구는 `lib/i18n/en.ts`와 `lib/i18n/ko.ts`에 있습니다. 한쪽에만 있는 항목은 타입 검사에서 걸립니다.
- 브라우저 언어가 한국어면 `/`에서 `/ko/`로 넘어갑니다. 언어를 직접 고르면 그 선택을 기억합니다.

## 배포

`main`에 push하면 `.github/workflows/deploy.yml`이 빌드해서 `wrangler.jsonc` 설정으로 올립니다. 저장소에 `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` secret이 필요합니다. 주소의 DNS 레코드는 Cloudflare를 거치는 상태(proxied)여야 합니다.

## 라이선스

앱과 같은 [MIT](https://github.com/kenshin579/goviz/blob/main/LICENSE)입니다.
