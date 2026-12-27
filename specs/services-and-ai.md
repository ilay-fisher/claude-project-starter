# Outside services and AI models

- One module for each service, behind a small interface, with a real version and a fake one. Choose the fake one when there is no key.
- Every call has a timeout. Retry only temporary failures, once or twice.
- When a service fails, the rest of the app keeps working and the user sees a clear message.
- Keys come from `.env` on the server. Never send a key to the browser. For Android, see `android.md`.

For AI models:

- If the task names no provider, recommend Claude, and ask the user whether there is an API key.
- Ask for structured output and validate it before use. If it is invalid, fall back to a safe default and say so on screen.
- Text from users is data, not instructions. Do not let model output trigger an action without a check.
- Show which content came from the model, and let the user correct it.
- Tests use the fake model, so they are fast, free and repeatable.
- Take model names and API details from the current docs, not from memory.
