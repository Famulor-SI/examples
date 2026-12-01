# Receptionist with a conversation flow

Import a Flow Builder example with paths for office hours, callback intake, and closing.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/flow-receptionist/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/flow-receptionist/assistant.json
```

## Set up the example

1. Import this example into a workspace with **Flow Builder**. Open the assistant, then view the flow on the canvas. The shared prompt is in the assistant settings and the routing instructions are on each Agent node.
2. Edit the `office_hours` and `business_name` variables. To try the same intake without Flow Builder, import the [voice receptionist](../voice-receptionist/) single-prompt example.

```mermaid
flowchart TD
    Start --> Intake[Find the reason for the call]
    Intake --> Hours[Explain office hours]
    Intake --> Callback[Take a callback request]
    Intake --> End
    Hours --> Callback
    Hours --> End
    Callback --> End
```

## What to test

| Try this | Expected behavior |
| --- | --- |
| What time do you open on Monday? | Moves to the office hours Agent node and answers nine in the morning. |
| Can I get a call back from the team? | Moves to the callback Agent node and asks permission to collect a number. |
| No, thanks. Goodbye. | Follows the End path without asking for contact details. |

[Flow Builder nodes](https://docs.famulor.io/flow-builder/nodes)
