# `Resources` 예제 파일의 설명 

## 표준 LaTeX 클래스 

`article.nmd` ::  `\documentclass{article}`로 하는 예제. samples의 `02_article_sample/standardlatexarticle.md`가 사용한다.
`report.nmd`, `book.nmd` ::  표준 report, book 클래스. kotex 없음.
`articlekotex.nmd` ::  document class는 article이고 한국어 사용 예제. samples의 `standardlatexarticle_ko.md`, `08_paragraph_tagging/`이 사용한다.
`reportkotex.nmd` ::  `report.cls` + `kotex.sty`
`bookkotex.nmd` :: `book.cls` + `kotex.sty`. samples의 `06_typst/ko-twoside.md`가 사용한다.

## oblivoir 클래스 

`articlelike.nmd` ::  문서 클래스는 `oblivoir`이지만 `article` 모드로 작성하는 문서의 preamble 예제. samples의 `04_essay/`, `07_misctest/`, `10_lshort-ko_example/`, `12_external/`이 사용한다.
`oblivoirbook.nmd` ::  문서 클래스 `oblivoir`에 `[chapter]` 옵션.

## beamer 

`beamermd.nmd` ::  beamer 설정. samples의 `05_beamer/`가 사용한다.

## mapping yaml 샘플

`postit.yaml` ::  samples의 `07_misctest/postittest.md`가 사용함. postit 패키지 활용.
`lshort-ko_example.yaml` :: samples의 `10_lshort-ko_example/`이 사용. showexam 등.
`amsthm.yaml` ::  `theorem`, `corollary`, `lemma`, and `proof`. samples의 `04_essay/`가 사용한다.

## csl

`ndhmd2typst`가 문헌목록을 만들기 위해 사용하는 스타일 파일

