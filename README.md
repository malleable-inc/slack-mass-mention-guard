# Slack mass-mention guard for Claude Cowork

Claude can post ordinary Slack messages. When a Slack connector call contains `@channel`, `@here`, or `@everyone` in the message text, this hook blocks the call and directs Claude to save the message as a Slack draft.

## Install

- **Marketplace.** In Claude, open **Plugins → Add → Add marketplace** (under **Customize** in older layouts). Enter `malleable-inc/slack-mass-mention-guard`, then install **Slack mass-mention guard** from the marketplace.
- **ZIP.** [Download the plugin ZIP](https://github.com/malleable-inc/slack-mass-mention-guard/releases/latest/download/slack-mass-mention-guard.zip), then upload it from **Plugins** in Claude.

Start a new Cowork session with Slack connected and the plugin enabled. The hook runner needs `node` on its PATH. The plugin has no settings.

See the [plugin README](plugins/slack-mass-mention-guard/README.md) for a test-channel walkthrough and the checks this example covers.
