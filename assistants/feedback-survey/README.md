# Post-service feedback survey

Ask for a rating and an optional comment, then extract the results in History.

**Channels** Outbound phone, web call

[System prompt](prompt.md) · [Assistant JSON](assistant.json)

## Import with the CLI

[Log in to your workspace](../../README.md#authenticate-your-workspace) once, then copy this command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/feedback-survey/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

## Import with the API

[Clone the repository and set your API key](../../README.md#import-with-the-rest-api). Run this command from the repository root.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/feedback-survey/assistant.json
```

## Set up the example

1. The payload includes three **Post-call analysis** fields. Open the conversation in **History** after testing to review the extracted values.
2. Use **Test → Web call** for the opening and survey responses. If you connect a campaign later, use a test audience first.

## What to test

| Try this | Expected behavior |
| --- | --- |
| Yes. Four out of five. I liked the reminders. | Captures a rating of four and the comment. |
| I’ll give it a three. Actually, make that four. | Uses four as the final rating. |
| I don't want to answer. | Ends politely and leaves the rating empty. |

[Post-call analysis](https://docs.famulor.io/assistants/analysis)
