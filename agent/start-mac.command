#!/bin/zsh -l
# 더블클릭하면 ndhmd 에이전트를 켜고 웹 작업대를 엽니다.
# 기본 브라우저가 Safari 라면 아래 줄의 맨 앞 # 을 지우십시오.
# export NDHMD_BROWSER="Google Chrome"

export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:/Library/TeX/texbin"
cd "${0:A:h}"
if ! command -v node >/dev/null; then
  echo "Node.js 가 없습니다. https://nodejs.org 에서 설치한 뒤 다시 실행하십시오."
  read "?Enter 를 누르면 닫힙니다."
  exit 1
fi
node start.mjs "$@" || read "?Enter 를 누르면 닫힙니다."
