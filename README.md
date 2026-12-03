# Famulor Examples

Import an AI assistant into your Famulor workspace, then adapt its prompt, greeting, and tools for your business.

[![Validate examples](https://github.com/Famulor-SI/examples/actions/workflows/validate.yml/badge.svg)](https://github.com/Famulor-SI/examples/actions/workflows/validate.yml)

[Deutsch](README.de.md) · [Famulor dashboard](https://app.famulor.io) · [Documentation](https://docs.famulor.io) · [Famulor Skill](https://github.com/Famulor-SI/Famulor-Skill)

## Browse before you import

Start with the [voice receptionist](assistants/voice-receptionist/) or [browse all examples](#browse-the-examples) to read the prompts and test scenarios without signing in. Import only when ready: it creates a real assistant in the selected workspace, but does not connect a channel or start a call.

## Authenticate your workspace

You need a Famulor workspace with **API Access** and a workspace API key with `assistants:write`. Create a key under **Settings → API & MCP**. For the CLI, install Node.js 22 or newer and log in once.

```bash
npx --yes famulor@0.1.25 auth login
npx --yes famulor@0.1.25 auth whoami
```

Check the workspace shown by `auth whoami`. If you use a white-label domain, pass `--base-url https://your-workspace.example.com` when you log in. The CLI remembers the host with your saved login. [CLI authentication](https://docs.famulor.io/cli/authentication)

## Import an example in one command

Copy the command below to create a voice receptionist. Each example page has its own command.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/voice-receptionist/assistant.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

The response contains the new assistant under `data`. Find it under **Assistants**. Importing creates the assistant and its settings. Connecting a channel or starting a call is a separate action. Run the import once per assistant you want to create.

## Browse the examples

Each folder contains a readable prompt, a request body for the Famulor API, and scenarios to test after import. **DE** links to a localized prompt, greeting, and import command.

### Front desk and routing

| Example | Channels | What it does |
| --- | --- | --- |
| [Voice receptionist](assistants/voice-receptionist/) · [DE](assistants/voice-receptionist/#deutsch) | Phone, web call | Answer front-desk questions and take a callback request. |
| [Receptionist with a conversation flow](assistants/flow-receptionist/) | Phone, web call | Import a Flow Builder example with paths for office hours, callback intake, and closing. |
| [Warm transfer to a supervisor](assistants/warm-transfer/) · [DE](assistants/warm-transfer/#deutsch) | Phone | Ask permission to brief and connect a teammate, with a fallback if the handoff fails. |
| [Hotel guest concierge](assistants/hotel-concierge/) | Phone, web call | Answer guest questions and take requests that the front desk can review. |
| [Automotive service intake](assistants/automotive-service-intake/) | Phone, web call | Take a service request or route a repair status question to the right team. |

### Booking, sales, and follow-up

| Example | Channels | What it does |
| --- | --- | --- |
| [Clinic appointment desk](assistants/clinic-appointments/) · [DE](assistants/clinic-appointments/#deutsch) | Phone, web call | Check availability and handle booking, rescheduling, or cancellation with a connected calendar. |
| [Inbound lead qualification](assistants/lead-qualification/) | Phone, web call | Understand a prospect’s needs and agree on a next step without pressure. |
| [Voicemail-aware outbound callback](assistants/voicemail-callback/) · [DE](assistants/voicemail-callback/#deutsch) | Direct outbound phone call | Keep human greetings and answering machine messages separate. |
| [Post-service feedback survey](assistants/feedback-survey/) | Outbound phone, web call | Ask for a rating and an optional comment, then extract the results in History. |
| [Restaurant pickup order intake](assistants/restaurant-order-intake/) | Phone, web call | Collect a draft order, apply corrections, and read it back before submission. |

### Customer support

| Example | Channels | What it does |
| --- | --- | --- |
| [Multi-intent support triage](assistants/support-triage/) | Phone, web call | Separate billing, technical support, and sales requests, then handle one issue at a time. |
| [Product knowledge support](assistants/knowledge-base-support/) | Web chat, phone | Answer policy and product questions from an attached knowledge base. |
| [WhatsApp and email support](assistants/whatsapp-email-support/) | WhatsApp text, email | Draft channel-appropriate inbound replies from the same support prompt. |
| [Account support with identity boundaries](assistants/verified-account-support/) | Phone, web chat | Answer public account questions and send private requests to a verified channel. |

## Import with the REST API

Clone the repository if you want to inspect or edit the request body before importing.

```bash
git clone https://github.com/Famulor-SI/examples.git
cd examples
```

Set `FAMULOR_API_KEY` in your shell using your workspace key. On a white-label workspace, set `FAMULOR_BASE_URL` to your HTTPS origin, without a trailing slash. The example uses curl 7.76 or newer.

```bash
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?Set FAMULOR_API_KEY first}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/voice-receptionist/assistant.json
```

A successful request returns HTTP `201` with the assistant ID in `data.id`. For the CLI, you can also run `npx --yes famulor@0.1.25 create-assistant --input assistants/voice-receptionist/assistant.json` from the clone. Add `--dry-run` to preview the request without sending it. [API authentication and errors](https://docs.famulor.io/api-reference/introduction)

## Customize and test

1. Open the imported assistant. Edit the business name and other **Variables**, then review the greeting, prompt, and sample facts.
2. Connect your own calendar, knowledge base, transfer destination, or messaging channel if the example uses one. The example page lists the required setup.
3. For voice examples, open **Test → Web call** and try the example's scenarios. Use a phone number you control for direct outbound calls, voicemail, and phone transfers. For WhatsApp and email, send a test message through the connected channel. [Test an assistant](https://docs.famulor.io/assistants/overview#test-an-assistant-by-voice-and-text)

If you only need the prompt, open `prompt.md` and paste it into **System prompt**. Set the greeting and variables from the JSON file so placeholders such as `{{business_name}}` are filled during the conversation. [Prompt writing](https://docs.famulor.io/assistants/prompt-writing) · [Custom variables](https://docs.famulor.io/assistants/variables)

## Import a template from your Famulor catalog

To use an existing template from **Choose template**, list the templates visible to your workspace. This listing needs the `assistants:read` scope.

```bash
npx --yes famulor@0.1.25 list-prompt-templates --language en --q Receptionist
npx --yes famulor@0.1.25 create-assistant --template-id YOUR_TEMPLATE_ID
```

Use the `id` of the template you chose. With REST, send `{"template_id":"YOUR_TEMPLATE_ID"}` to the same create endpoint. Famulor starts with the visible template's settings and applies any fields you supply. [Assistant templates](https://docs.famulor.io/assistants/overview#use-case-templates)

## Contribute

Share an original example or improve an existing one. [Contributing guide](CONTRIBUTING.md) · [MIT license](LICENSE)

The gallery and use cases draw on Famulor's template catalog and the public [Vapi Examples](https://github.com/VapiAI/examples) and [LiveKit Agents examples](https://github.com/livekit/agents/tree/main/examples). The prompts and request bodies use Famulor's assistant configuration.
