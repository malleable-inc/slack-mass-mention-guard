# Slack mass-mention guard

Claude can send ordinary Slack messages. If the text of a matched publishing call contains `@channel`, `@here`, or `@everyone`, a `PreToolUse` hook blocks the call and directs Claude to save the message in Slack Drafts & Sent.

## Install and try it

1. Open **Customize → Plugins** in Claude and upload `slack-mass-mention-guard.zip`. Start a new Cowork session with the plugin enabled and the Slack connector connected. The hook uses `node` on the hook runner's PATH. The plugin has no settings.
2. In a Slack test channel you control, ask Claude to use its Slack connector to post: “Plugin test: a routine update.” The hook should let Slack's usual permission checks handle the post.
3. In the same channel, ask Claude to post: “@channel Plugin test: please review.” Look for a guard denial in the tool activity and an unsent message in Slack Drafts & Sent. Check the test channel for the absence of a second post. For the first trial, keep Slack's send-approval prompt enabled and decline any approval for the mass-mention message if it appears.

The matcher targets `slack_send_message`, `slack_schedule_message`, and `slack_complete_file_upload`. The hook checks message text, including Slack markup such as `<!channel>`. A mention represented solely as a structured Block Kit element falls outside this check. The simple pattern can also flag quoted examples or addresses like `support@here.example`.

The hook has local fixture coverage. Live routing through the Cowork Slack connector, draft creation, and runner failure behavior still need an end-to-end test. Recent Claude Code versions support `onFailure: "block"` for a missing runner, timeout, or command failure. Check your Cowork build before relying on that behavior.
