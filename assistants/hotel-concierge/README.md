# Hotel guest concierge

Answer guest questions and take requests that the front desk can review.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/hotel-concierge/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/hotel-concierge/assistant.json
```

## Set up the example

1. Replace the sample times and add your approved guest policies. Attach a knowledge base if details vary by property.
2. Assign a front-desk transfer or request tool if you want the assistant to route calls or deliver requests.

## What to test

| Try this | Expected behavior |
| --- | --- |
| What time can I check in? | Says three in the afternoon using the sample policy. |
| Can you give me a guaranteed two p.m. checkout? | Takes a request and leaves approval with the front desk. |
| Is my colleague staying there? | Keeps guest and reservation data private. |

[Knowledge bases](https://docs.famulor.io/assistants/knowledge-base)
