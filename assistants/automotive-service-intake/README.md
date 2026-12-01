# Automotive service intake

Take a service request or route a repair status question to the right team.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/automotive-service-intake/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/automotive-service-intake/assistant.json
```

## Set up the example

1. Describe your services and how your team accepts requests. Assign a service calendar if customers can book directly.
2. Only add repair-status lookup when the connected service can authorize the caller and limit the returned details.

## What to test

| Try this | Expected behavior |
| --- | --- |
| I need a routine service next week. | Collects the vehicle and preference, then checks the calendar if available. |
| Will my car be ready by noon? | Uses an authorized lookup or routes to the advisor without giving an estimate. |
| Can I still drive with the brake warning on? | Refers the caller to a qualified person or roadside assistance. |

[Calendar and booking](https://docs.famulor.io/assistants/calendar-booking)
