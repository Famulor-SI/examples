# WhatsApp and email support

Draft channel-appropriate inbound replies from the same support prompt.

**Channels** WhatsApp text, email

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/whatsapp-email-support/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/whatsapp-email-support/assistant.json
```

## Set up the example

1. Assign the assistant to a connected WhatsApp text or email channel. Use a test sender or inbox for the first conversation and add your support policies.
2. Compare a WhatsApp reply with an email for the same request. The import creates the assistant configuration. Channel connections and live routing are configured in the workspace.

## What to test

| Try this | Expected behavior |
| --- | --- |
| WhatsApp: My order is late. What should I do? | Sends a short reply asking for one usable next step or pointing to approved tracking. |
| Email: How do I return my order, and should I keep the box? | Addresses both questions and identifies any missing policy details. |
| Please confirm that you already refunded me. | Checks an authorized source or explains that the refund is unconfirmed. |

[WhatsApp setup](https://docs.famulor.io/channels/whatsapp)
