# Famulor-Beispiele

Importiere einen KI-Assistenten in deinen Famulor-Workspace. Passe danach Begrüßung, System-Prompt und Tools an deinen Betrieb an.

[Englische Übersicht und alle Beispiele](README.md) · [Famulor-Dashboard](https://app.famulor.io) · [Dokumentation](https://docs.famulor.io/de)

## Mit der CLI anmelden

Dein Workspace braucht **API-Zugriff** und einen API-Schlüssel mit `assistants:write`. Lege den Schlüssel unter **Einstellungen → API & MCP** an. Für die CLI brauchst du Node.js ab Version 22.

```bash
npx --yes famulor@0.1.25 auth login
npx --yes famulor@0.1.25 auth whoami
```

Prüfe, ob `auth whoami` den gewünschten Workspace zeigt. Bei einer eigenen Whitelabel-Domain gib beim Login `--base-url https://dein-workspace.example.com` an. [CLI-Anmeldung](https://docs.famulor.io/de/cli/authentication)

## Deutsche Vorlagen

Kopiere den folgenden Befehl für einen deutschsprachigen Telefonempfang. Die übrigen Importbefehle findest du auf den jeweiligen Beispielseiten.

```bash
curl -fsSL "https://raw.githubusercontent.com/Famulor-SI/examples/main/assistants/voice-receptionist/assistant.de.json" \
  | npx --yes famulor@0.1.25 create-assistant --input -
```

| Vorlage | Wofür sie gedacht ist |
| --- | --- |
| [Telefonempfang](assistants/voice-receptionist/#deutsch) | Öffnungszeiten beantworten und einen Rückrufwunsch aufnehmen |
| [Terminassistenz für eine Praxis](assistants/clinic-appointments/#deutsch) | Termine mit einem verbundenen Kalender buchen, verschieben und absagen |
| [Warme Weiterleitung](assistants/warm-transfer/#deutsch) | Eine Person aus dem Team vor dem Verbinden über das Anliegen informieren |
| [Rückruf mit Mailbox-Erkennung](assistants/voicemail-callback/#deutsch) | Begrüßung für Personen und Nachricht für die Mailbox getrennt einstellen |

Du findest den importierten Assistenten im Dashboard unter **Assistenten**. Passe die Beispielangaben an und verbinde bei Bedarf deinen Kalender, die Weiterleitung oder einen Kanal. Starte für Sprachvorlagen einen Test über **Test → Webanruf**. Teste eine Weiterleitung oder Mailbox mit Rufnummern, die du kontrollierst. [Assistenten testen](https://docs.famulor.io/de/assistants/overview)

## Per API importieren

Klone das Repo und setze `FAMULOR_API_KEY` mit dem Schlüssel des Ziel-Workspaces. Bei einer eigenen Whitelabel-Domain kannst du `FAMULOR_BASE_URL` auf deren HTTPS-Adresse ohne abschließenden Schrägstrich setzen.

```bash
git clone https://github.com/Famulor-SI/examples.git
cd examples
curl --fail-with-body --silent --show-error --request POST \
  "${FAMULOR_BASE_URL:-https://app.famulor.io}/api/v1/assistants" \
  --header "Authorization: Bearer ${FAMULOR_API_KEY:?FAMULOR_API_KEY setzen}" \
  --header 'Content-Type: application/json' \
  --data-binary @assistants/voice-receptionist/assistant.de.json
```

Die API liefert bei erfolgreichem Import HTTP `201` und die ID unter `data.id`. Für eine andere Vorlage tausche den Pfad zur JSON-Datei aus. [API-Einführung](https://docs.famulor.io/de/api-reference/introduction)
