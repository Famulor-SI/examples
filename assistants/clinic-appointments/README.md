# Clinic appointment desk

Check availability and handle booking, rescheduling, or cancellation with a connected calendar.

**Channels** Phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json) · [Deutsch](#deutsch)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/clinic-appointments/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/clinic-appointments/assistant.json
```

Use `assistant.de.json` in the same path for the German version.

## Set up the example

1. Assign one test calendar under **Assistant settings → Calendar**. Enable **Book**, **Cancel**, and **Reschedule** where the calendar supports them. The built-in calendar or a supported integration can supply these actions.
2. Review the calendar’s event type, timezone, and required booking fields. Use synthetic contact details while testing.

## What to test

| Try this | Expected behavior |
| --- | --- |
| Do you have anything next Thursday afternoon? | With a calendar, offers returned slots and asks for confirmation before booking. |
| Can you move my appointment to Friday? | Checks the existing booking and a new slot, then asks before changing it. |
| Is my appointment confirmed? | Without a successful calendar result, explains that this is a request and remains unconfirmed. |

[Calendar and booking](https://docs.famulor.io/assistants/calendar-booking)

## Deutsch

[Deutscher System-Prompt](prompt.de.md) · [Deutsche Importdatei](assistant.de.json) · [Anmeldung und Import](../../README.de.md)

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/clinic-appointments/assistant.de.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```
