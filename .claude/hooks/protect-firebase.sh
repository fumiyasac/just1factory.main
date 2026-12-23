#!/bin/bash
FILE_PATH=$(echo "$CLAUDE_TOOL_INPUT" | jq -r '.file_path // empty' 2>/dev/null)

if [[ "$FILE_PATH" == *firebase.json ]]; then
  CONTENT=$(echo "$CLAUDE_TOOL_INPUT" | jq -r '.new_string // .content // empty' 2>/dev/null)
  if echo "$CONTENT" | grep -q '"hosting"'; then
    echo '{"decision":"block","reason":"firebase.json の hosting セクションを変更しようとしています。hosting の変更は手動で行ってください。"}'
  fi
fi
