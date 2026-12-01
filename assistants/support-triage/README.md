# Multi-intent support triage

Separate billing, technical support, and sales requests, then handle one issue at a time.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/support-triage/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/support-triage/assistant.json
```

## Set up the example

1. Add your supported issues, escalation rules, and public policies to the prompt or a knowledge base.
2. Assign the relevant handoff, ticket, or lookup tools. Try the intake before connecting any write actions.

## What to test

| Try this | Expected behavior |
| --- | --- |
| My invoice looks wrong, and the app also crashes on startup. | Acknowledges both issues and asks which to address first. |
| I want a refund now. | Handles the dispute through the configured route and confirms a refund only after an action succeeds. |
| It says the login link has expired. | Asks a focused question or offers one documented step without asking for the login link or password. |

[Built-in tools](https://docs.famulor.io/assistants/built-in-tools)
