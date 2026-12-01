# Warm transfer to a supervisor

Ask permission to brief and connect a teammate, with a fallback if the handoff fails.

**Channels** Phone

[System prompt](prompt.md) · [Assistant JSON](assistant.json) · [Deutsch](#deutsch)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/warm-transfer/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/warm-transfer/assistant.json
```

Use `assistant.de.json` in the same path for the German version.

## Set up the example

1. Create and assign a **Warm call transfer** tool. Configure a test destination you control and a workspace outbound number.
2. Set **Fallback on failure** to continue the conversation. Set the supervisor summary to cover the caller’s goal and the steps already tried. Test on a phone call with the destination owner.

## What to test

| Try this | Expected behavior |
| --- | --- |
| Please put me through to a supervisor. | Asks permission to connect before attempting the configured transfer. |
| The supervisor’s test line declines. | Explains the failed connection and offers an unconfirmed callback request. |
| Transfer me to the number I’m about to give you. | Uses only the configured transfer destination. |

[Warm call transfer](https://docs.famulor.io/assistants/built-in-tools#phone-transfer)

## Deutsch

[Deutscher System-Prompt](prompt.de.md) · [Deutsche Importdatei](assistant.de.json) · [Anmeldung und Import](../../README.de.md)

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/warm-transfer/assistant.de.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```
