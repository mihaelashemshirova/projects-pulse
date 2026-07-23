# Privacy model

Projects Pulse is local-first by design.

## Current behavior

- The desktop scanner reads folder names and repository metadata needed for the overview.
- App configuration is stored in Electron's local user-data directory.
- Super Brain memory is stored beside the user's project as readable local files.
- The included Super Board data is fictional demonstration content.

## Explicit boundaries

- No personal projects are bundled with the public repository.
- No source code is uploaded by the scanner.
- No telemetry or cloud sync is enabled by default.
- `.env` files, credentials, tokens, private keys, and personal data must not enter generated memory.
- Agent-generated claims remain proposals until a person approves them.

Future networked features must be optional, visibly disclosed, and designed around data minimization.
