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
- 한글 문서(.hwpx) 불러오기 — **전체 기능에서만**. 작업공간을 비우고 새로 시작합니다.

## 맛보기의 HTML→PDF

맛보기에는 PDF 컴파일이 없는 대신 **HTML→PDF** 단추가 있습니다. LaTeX를 거치지 않고 HTML을 브라우저의 인쇄 기능("PDF로 저장")으로 PDF로 만드므로, PDF와 원고의 서로 찾기가 되지 않고 모르는 문단·글자 모양은 구현되지 않습니다. 제대로 된 조판 결과는 전체 기능의 PDF 컴파일을 쓰십시오.
