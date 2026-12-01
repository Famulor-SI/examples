# Voicemail-aware outbound callback

Keep human greetings and answering machine messages separate.

**Channels** Direct outbound phone call

[System prompt](prompt.md) · [Assistant JSON](assistant.json) · [Deutsch](#deutsch)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/voicemail-callback/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/voicemail-callback/assistant.json
```

Use `assistant.de.json` in the same path for the German version.

## Set up the example

1. This payload enables **Answering machine detection** and **Leave a voicemail message** on the assistant for direct outbound calls. Edit the **Voicemail message** to match your business.
2. Use a workspace number and a test destination you control. Check a human answer and a mailbox separately. For campaigns, configure detection and the voicemail message on the campaign.

## What to test

| Try this | Expected behavior |
| --- | --- |
| A person answers and says now is a bad time. | Keeps the conversation short and ends after the person declines. |
| A test mailbox answers. | Detection uses the configured generic voicemail message and ends the call. |
| Another person picks up and asks what the call is about. | Keeps the reason private and uses generic callback information. |

[Voicemail behavior](https://docs.famulor.io/assistants/conversation-quality#voicemail)

## Deutsch

[Deutscher System-Prompt](prompt.de.md) · [Deutsche Importdatei](assistant.de.json) · [Anmeldung und Import](../../README.de.md)

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/voicemail-callback/assistant.de.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```
