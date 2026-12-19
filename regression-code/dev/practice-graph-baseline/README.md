# Practice 그래프 단계 0 기준선

제품 소스 기준: `b371e2c27f5e6f72339c1c62a7fcc74575f4c262`. 캡처 시 `regression-code/src/`에는 이 커밋과 다른 작업 변경이 없었다. 해당 커밋을 별도 checkout에서 실행하면 기존 streaming/SVG 구현을 비교할 수 있다. 사용자 작업 트리 reset/checkout으로 비교하지 않는다.

Node는 프로젝트 `.nvmrc`/engines 기준 24.22.3을 사용했다. 이 PC의 기본 Node 26 대신 다음 경로를 사용했다.

```powershell
$env:Path = "$env:LOCALAPPDATA/spred-tools/node-v24.22.3-win-x64;" + $env:Path
```

`regression-code/`에서 실행한다.

```powershell
npm run test:practice-graph-baseline
npm run bench:practice-graph
```

검사는 `expected.json`의 전체 DTO/점수와 대조한다. 측정은 `node-latest.json`에 기록하며 원본 `node-baseline.json`은 보존한다. `capture:practice-graph-baseline`은 최초 캡처 전용이며 expected 파일이 있으면 거부한다. 후속 구현을 통과시키기 위해 expected를 다시 생성하지 않는다.

8개 fixture는 빈/단일, Easy/Standard/Pro 혼합, 3분/1시간/2시간 입력이다. 실제 판정기로 합성 frame/target/onset을 처리한 뒤 그래프 관측을 측정한다. 대상 탐색·마이크·실제 경과시간은 포함하지 않는다. 혼합 Standard에는 null 24회, 득점 제외 4회, Trem 합성 16회, 원음정 Miss 19회, noOnset 101회가 포함된다(일부 범주 중첩). 같은 시각 그래프 중복 호출을 점수에 두 번 적용하지 않는다.

제품 개발 서버를 별도 터미널에서 연다.

```powershell
npm run dev -- --port 5199 --strictPort
```

브라우저 검사는 기존 저장소 방식대로 설치된 Playwright와 Chrome 경로를 환경변수로 지정한다. TEST_URL 기본값은 `http://127.0.0.1:5199/`다. 의존성을 제품 package.json에 새로 추가하지 않았다.

```powershell
$env:PLAYWRIGHT_MODULE = '설치된 playwright 패키지 절대 경로'
$env:CHROME_PATH = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
npm run bench:practice-graph-browser
npm run test:practice-graph-browser
```

브라우저 측정도 `browser-latest.json`에 기록한다. 최초 `--capture` 결과는 `browser-baseline.json`이며 덮어쓰기를 거부한다. SVG 생성·강제 layout만 측정하며 paint/composite·heap·GC·실연 지연으로 해석하지 않는다. 측정 스크립트의 브라우저/제품 import 경로는 단계 1 이동 시 함께 갱신한다.

단계 3 이후 포맷 4와 비교할 때는 기존 Trend 필드와 점수만 명시적으로 투영하여 expected와 대조하고, 추가 산점도·포맷 4 필드는 별도 검사한다. 새로운 부호 필드 때문에 기존 점수·Trend 검사를 약화시키지 않는다. 개발 fixture 생성은 고정된 회귀 사례이지 제품 기능이나 실제 연주 기록이 아니다.

계약·수명·bytes·검증 결과: [3.17.6](../../../docs/3.17.6-practice-graph-record-contract.md).
