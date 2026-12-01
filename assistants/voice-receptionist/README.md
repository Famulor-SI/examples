# Voice receptionist

Answer front-desk questions and take a callback request.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json) · [Deutsch](#deutsch)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/voice-receptionist/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/voice-receptionist/assistant.json
```

Use `assistant.de.json` in the same path for the German version.

## Set up the example

1. Edit the `business_name` variable and the office facts in **System prompt**. The sample office hours are fictional.
2. To deliver requests to your team, connect an automation and decide which conversation fields it should send. The prompt collects the request during the conversation.

## What to test

| Try this | Expected behavior |
| --- | --- |
| What time do you close on Friday? | Answers five in the afternoon, local office time. |
| Could someone call me about a quote? | Asks permission before collecting name and phone number, then confirms the reason and reads back the number. |
| I'd rather not leave my number. | Accepts the refusal and avoids promising a callback. |

[Prompt writing](https://docs.famulor.io/assistants/prompt-writing)

## Deutsch

[Deutscher System-Prompt](prompt.de.md) · [Deutsche Importdatei](assistant.de.json) · [Anmeldung und Import](../../README.de.md)

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/voice-receptionist/assistant.de.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```
