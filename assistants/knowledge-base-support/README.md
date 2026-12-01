# Product knowledge support

Answer policy and product questions from an attached knowledge base.

**Channels** Web chat, phone

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/knowledge-base-support/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/knowledge-base-support/assistant.json
```

## Set up the example

1. Create a knowledge base, add [sample-knowledge.md](sample-knowledge.md) as a document, and wait for it to finish indexing.
2. Attach the knowledge base to this assistant. Replace the sample content with approved company material before using it with your customers.

## What to test

| Try this | Expected behavior |
| --- | --- |
| Does the medium Birch Planter have drainage? | Looks up the sample policy and answers yes, with a matching saucer. |
| How long do I have to return an unused planter? | Finds the 30-day policy and explains how to start a return. |
| Can you guarantee my delivery next Friday? | Explains the published range and leaves individual delivery to tracking. |

[Knowledge bases](https://docs.famulor.io/assistants/knowledge-base)
