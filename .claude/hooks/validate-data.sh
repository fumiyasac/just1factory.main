#!/bin/bash
FILE_PATH=$(echo "$CLAUDE_TOOL_INPUT" | jq -r '.file_path // .content // empty' 2>/dev/null)

if [[ "$FILE_PATH" == */data.ts ]]; then
  RESULT=$(npx tsc --noEmit --pretty 2>&1)
  if [ $? -ne 0 ]; then
    echo "$RESULT"
    echo '{"decision":"block","reason":"data.ts に型エラーがあります。上記のエラーを修正してください。"}'
  fi
fi
