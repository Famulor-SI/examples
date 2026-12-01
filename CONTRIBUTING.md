# Contribute an assistant example

Start with a scenario someone can try after creating a Famulor assistant. Use a fictional business and sample data. Keep API keys, real conversations, and workspace resource IDs out of the repository.

1. Add a folder under `assistants/` with a descriptive kebab-case name.
2. Write the prompt in `prompt.md`. Describe the assistant's role, when to use tools, and how to handle missing information or a failed action.
3. Put the same text in `assistant.json` under `system_prompt`. Include the name, greeting, language, and any variables used by the prompt. Give variables sample values and let the workspace choose its default model and voice.
4. Add a README with the CLI and REST commands, setup steps, and test scenarios. Use the [voice receptionist](assistants/voice-receptionist/) as a starting point. Explain which tools or channels the reader needs to connect.
5. Link the example from the [main catalog](README.md). For a German translation, include both `prompt.de.md` and `assistant.de.json` and add a localized import command.

Run the checks with Node.js 22 or newer.

```bash
npx --yes --package famulor@0.1.25 -- node scripts/validate.mjs
```

The check compares each prompt to its JSON and runs the published CLI with `--dry-run` against a loopback address. It uses a dummy credential. For runtime behavior, try the README's scenarios in your own test workspace before proposing a change.

When you open a pull request, include the example's use case, any setup requirements, and what you tested. [Prompt writing](https://docs.famulor.io/assistants/prompt-writing) · [API reference](https://docs.famulor.io/api-reference/introduction)
