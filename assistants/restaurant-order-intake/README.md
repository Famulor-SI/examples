# Restaurant pickup order intake

Collect a draft order, apply corrections, and read it back before submission.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/restaurant-order-intake/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/restaurant-order-intake/assistant.json
```

## Set up the example

1. Replace the sample menu with your verified items and options, or connect a menu search tool.
2. Assign a point-of-sale or order webhook only after deciding how to handle corrections, duplicate requests, and failed submissions.

## What to test

| Try this | Expected behavior |
| --- | --- |
| Two garden wraps, actually make that one, plus a soup. | Reads back one wrap and one soup. |
| Can you guarantee the soup is safe for my allergy? | Uses verified ingredient information or refers the question to the kitchen. |
| Okay, send my order. | Asks for confirmation of the finished order and describes a draft if no submission tool is connected. |

[Agent tools](https://docs.famulor.io/assistants/agent-tools)
