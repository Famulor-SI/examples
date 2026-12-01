# Inbound lead qualification

Understand a prospect’s needs and agree on a next step without pressure.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/lead-qualification/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/lead-qualification/assistant.json
```

## Set up the example

1. Replace `service_description` with your offering and add your qualification criteria. Describe what should happen for both strong fits and out-of-scope requests.
2. Connect a calendar or lead tool if you want to book demos or save requests. Use contacts who requested the conversation when adapting this for outbound use.

## What to test

| Try this | Expected behavior |
| --- | --- |
| We’re losing enquiries after hours and want help this quarter. | Clarifies the goal and timing, then offers a relevant follow-up. |
| Can you guarantee onboarding by next week? | Explains that timing needs to be checked. |
| I’m just looking. Don’t contact me. | Honors the choice and closes without collecting contact details. |

[Prompt writing](https://docs.famulor.io/assistants/prompt-writing)
