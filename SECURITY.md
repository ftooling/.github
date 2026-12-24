# Security Policy

Thank you for helping keep `ftooling` projects safe.

## Reporting a vulnerability

Report suspected vulnerabilities privately:

- **GitHub Private Vulnerability Reporting** on the affected repository, or
- **Email:** `security@ftooling.dev`

Do not open public issues with exploit code or target details. We aim to acknowledge reports within 48 hours and coordinate a fix before public disclosure.

## Code Signing Policy

- **Roles:** maintainers own source, release workflow, and signing approvals; GitHub Actions builds tagged release artifacts; SignPath Foundation provides the code signing certificate.
- **Pipeline:** product release workflows build artifacts from tagged commits with pinned actions, least-privilege permissions, and published `SHA256SUMS.txt` checksums.
- **Status:** SignPath Foundation has approved `fcode` for free code signing provided by [SignPath.io](https://signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). GitHub Actions test-signing is verified with the self-signed test certificate. Production Authenticode signing activates once the SignPath HSM release certificate is issued; until then `fcode` releases are verified with published SHA-256 checksums (`SHA256SUMS.txt`).
- **Privacy:** [https://ftooling.dev/fcode/privacy](https://ftooling.dev/fcode/privacy).

## Privacy & local-first defaults

`ftooling` tools store state locally by default (`XDG` directories on Linux/macOS, Known Folders on Windows). Crash/diagnostic telemetry is opt-in only, scrubs credentials/paths before transmission, and respects `DO_NOT_TRACK=1`.
