# ndhmd 웹 작업대

[ndhmdWriter](https://github.com/xltxlvr/ndhmdwriter)와 비슷한 일을 브라우저에서 하는 웹앱입니다. ndhmd4tex(.tex 변환)과 ndhmd2html(HTML 변환)이 브라우저 안에서 그대로 돌아가고, PDF는 내 컴퓨터의 로컬 에이전트가 만듭니다.

## 꼭 알아 두십시오

1. **PDF 만들기(LaTeX 컴파일)에는 내 컴퓨터에 TeX Live(또는 MiKTeX)가 설치되어 있어야 합니다.** 브라우저만으로는 PDF를 만들 수 없습니다. 로컬 에이전트(`agent/ndhmd-agent.mjs`, Node.js 18 이상)가 `latexmk`로 컴파일합니다. 자세한 것은 [agent/README.md](agent/README.md)를 보십시오.
2. **hwpx 불러오기는 "맛보기"(`?lite`)에서는 동작하지 않습니다.** 전체 기능으로 여십시오.
3. **작성한 문서는 어떤 것도 컴퓨터 밖으로 전송되지 않습니다.** 변환은 브라우저 안에서 하고, PDF 컴파일은 내 컴퓨터(127.0.0.1)의 에이전트가 합니다. 작업 내용은 이 브라우저에만 저장됩니다. 인터넷에서 받아 오는 것은 변환 엔진(Pyodide)·PDF 보기(PDF.js)·배포 리소스·hwpx 변환기 같은 *프로그램과 자료*뿐입니다.

## 구성

| 폴더·파일 | 내용 |
|---|---|
| `index.html` | 안내 페이지 |
| `app/` | 웹앱 (`app/?lite`는 PDF 컴파일이 없는 맛보기) |
| `agent/` | 로컬 에이전트와 설명서 |
| `resources/` | ndhmd4tex 배포 리소스 (필요할 때 앱에서 연결) |
| `hwpx/` | hwpx 변환기 [hwpx2ndhmd](https://github.com/xltxlvr/hwpx2ndhmd) (처음 쓸 때만 받아 감) |

## 브라우저만으로 되는 것

- 원고 작성, 서랍(여러 파일을 `{{파일}}`로 묶는 구조), 목차, 라벨·상호참조 점검
- ndhmd4tex으로 .tex 변환, ndhmd2html로 HTML 변환
- 원고·그림·zip 올리기, zip으로 내보내기
- `:::{for}` 로 csv·tsv·xlsx 표의 행 돌리기 — 표 파일을 원고와 함께 올리면 됩니다. csv·tsv는 편집창에서 고칠 수 있습니다. xlsx를 처음 읽을 때는 openpyxl을 인터넷(PyPI)에서 받습니다
- ```` ```external ```` 블록과 `{{=이름}}` — 웹에서 외부 도구를 돌리지는 않습니다. 내 컴퓨터에서 `--external` 로 한 번 변환한 뒤 원고 폴더를 `_external/`(과 `prelude:`·`deps:` 파일)째 올리면 그 결과로 변환합니다. HTML에 PDF 그림을 넣으려면 `_external/` 에 PNG도 있어야 하므로 ndhmd2html로도 한 번 변환해 두십시오
- 한글 문서(.hwpx) 불러오기 — **전체 기능에서만**. 작업공간을 비우고 새로 시작합니다.

## 그림 형식

PNG·JPG·BMP·PDF는 그대로, SVG는 로컬 에이전트가 PDF로 바꿔 컴파일합니다. **GIF·WebP·TIFF**는 처음 쓸 때 Pillow를 받아(처음 한 번만) PNG로 바꿉니다. 움직이는 GIF·WebP는 **첫 프레임만** 들어가고, 투명한 부분은 보존되지 않습니다. 움직이는 PDF(`--animation`)는 웹앱에서 지원하지 않으며, 필요하면 ndhmd4tex을 내려받아 로컬에서 돌리십시오.

## 맛보기의 HTML→PDF

맛보기에는 PDF 컴파일이 없는 대신 **HTML→PDF** 단추가 있습니다. LaTeX를 거치지 않고 HTML을 브라우저의 인쇄 기능("PDF로 저장")으로 PDF로 만드므로, PDF와 원고의 서로 찾기가 되지 않고 모르는 문단·글자 모양은 구현되지 않습니다. 제대로 된 조판 결과는 전체 기능의 PDF 컴파일을 쓰십시오.

## 배포할 때 꼭 확인할 것: `.nojekyll`

저장소 **루트에 빈 `.nojekyll` 파일**이 있어야 합니다. 없으면 GitHub Pages가 Jekyll을 돌리는데, Jekyll은 맨 앞이 `---`로 시작하는 파일(`resources/`의 `articlelike.nmd`, `oblivoirbook.nmd`, `extra/defaultnoto.nmd`, `beamer/beamermd.nmd` 등)을 "머리말이 있는 페이지"로 보고 머리말을 떼어 낸 본문만 내보냅니다. 본문이 없으므로 **0바이트 파일**이 내려오고, 웹앱에서는 `setup:`을 적어도 `class`가 들어오지 않아 `\documentclass{book}`이 나옵니다. GitHub의 저장소 화면에서는 파일이 멀쩡해 보이므로 알아채기 어렵습니다.

- `.`으로 시작하는 파일은 macOS Finder에서 숨김 파일이라 복사·압축 해제 때 빠지기 쉽습니다. 터미널에서 `touch .nojekyll && git add .nojekyll` 하거나, GitHub 웹의 [Add file ▸ Create new file]에서 이름을 `.nojekyll`로 만드십시오.
- 웹앱 0.7.11부터는 자원을 받을 때 크기를 `resources/manifest.json`과 견주어, 다르면 [자원] 탭에 파일별로 "크기가 맞지 않음(받은 것 N바이트, manifest M바이트)"이라고 알려 줍니다.

