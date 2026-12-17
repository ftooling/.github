# Security Policy

Thank you for helping keep `ftooling` projects safe.

## Reporting a vulnerability

Report suspected vulnerabilities privately:

- **GitHub Private Vulnerability Reporting** on the affected repository, or
- **Email:** `security@ftooling.dev`

Do not open public issues with exploit code or target details. We aim to acknowledge reports within 48 hours and coordinate a fix before public disclosure.

## Privacy & local-first defaults

`ftooling` tools store state locally by default (`XDG` directories on Linux/macOS, Known Folders on Windows). Crash/diagnostic telemetry is opt-in only, scrubs credentials/paths before transmission, and respects `DO_NOT_TRACK=1`.
