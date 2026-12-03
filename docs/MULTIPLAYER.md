# 캠퍼스 사이 멀티플레이 (설계와 뼈대)

목표: 한 사람이 같은 이름과 색으로 여러 캠퍼스를 오가며 놀고, 친구가 지금 어느 캠퍼스에 있는지 보고 찾아간다.

## 1. 여권: 같은 출처라서 공짜로 공유된다
모든 게임이 `https://yj-yu.github.io/<저장소>/` 에 있으므로 브라우저 입장에서는 출처가 하나다.
그래서 `localStorage` 의 `univ.passport.v1` 하나를 모든 게임이 같이 읽고 쓸 수 있다(`passport.js`).

```js
{ id: "k3j9x2ab1c", name: "관악새내기", color: "#c8432b",
  stamps: { snu: { first, last, n }, kaist: {...} }, at: "snu", since }
```

게임 쪽에 붙이는 방법(한 줄 + 한 줄):
```html
<script src="https://yj-yu.github.io/univ-rpg/passport.js"></script>
```
```js
Passport.stamp(window.SCHOOL ? SCHOOL.id : "snu");     // 들어왔을 때
const me = Passport.get();                               // 이름, 색을 net.js hello 에 그대로 쓴다
new URLSearchParams(location.search).get("from")        // 허브나 다른 캠퍼스에서 왔으면 그 id
```
아직 게임 저장소에는 붙이지 않았다. 허브에서 플레이 단추를 누를 때 도장이 찍히고 `?from=` 이 붙는다.

## 2. 로비 서버: 캠퍼스 단위만
`server/` 는 Cloudflare Durable Object 하나짜리 로비다. 캠퍼스 안의 실시간 위치는 각 게임의 월드 서버(관악 `net.js`, 시립대 `server/room.js`)가 그대로 맡고,
로비는 "누가 어느 캠퍼스에 있나"만 다룬다. 5초마다 바뀐 때만 보내서 접속자가 많아도 전송량이 작다. 메시지 형식은 `server/lobby.js` 맨 위.

켜는 순서
1. Cloudflare 대시보드 Workers > Import a repository > `yj-yu/univ-rpg`, 루트 폴더 `server/`.
2. 생긴 주소를 `index.html` 의 `passport.js` 앞에 `<script>window.UNIV_LOBBY="wss://univ-lobby.<계정>.workers.dev/ws"</script>` 로 넣는다(시험은 허브 주소에 `?lobby=`).
3. 허브 카드와 지도에 캠퍼스별 접속자 수가 뜬다.

## 3. 다음 단계
- 각 게임 `net.js` 가 접속할 때 로비에도 `{t:"hello", pid, name, color, at:<학교 id>}` 를 보내기(지거국 9곳은 엔진이 같아 한 번 고쳐 옮기면 된다).
- 친구 목록: 여권 id 를 QR이나 짧은 코드로 주고받고 `{t:"follow"}` 로 위치 받기.
- 캠퍼스 정문에 "다른 캠퍼스로 가는 버스 정류장"을 두고 `Passport.travel(id, url)` 로 이동, 도착한 곳 정문에서 시작.
- 충남대와 KAIST처럼 붙어 있는 캠퍼스는 경계에서 걸어서 넘어가기.
