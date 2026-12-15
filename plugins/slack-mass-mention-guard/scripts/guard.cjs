#!/usr/bin/env node
// PreToolUse guard: keep Slack mass mentions in drafts.
// Usage (from hooks.json): node guard.cjs
const { readFileSync } = require("node:fs");
const massMention = /(?:@|<!)(channel|here|everyone)\b/i;

const { tool_input } = JSON.parse(readFileSync(0, "utf8"));
const { message, text, markdown_text, initial_comment } = tool_input;
const content = [message, text, markdown_text, initial_comment].join("\n");

if (massMention.test(content)) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason:
        "Mass mention blocked. Use slack_send_message_draft to save it unchanged in the same channel and thread.",
    },
  }));
}
// To allow the tool, print nothing.
