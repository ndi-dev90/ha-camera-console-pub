# Security

Camera data can reveal private spaces. Never include credentials, tokens, private media or production entity identifiers in issues, logs or examples. See the [privacy boundary](docs/architecture/privacy.md).

For a suspected vulnerability, use GitHub's private vulnerability reporting if it is enabled on the repository. If it is unavailable, contact the repository owner privately through an established channel; do not post exploit details publicly. A supported release policy will be established before the first release.

## Installation and releases

Install the JavaScript bundle from the repository or an owner published release.
Check the revision and its available verification results before installing. The bundle runs in the
Home Assistant dashboard with access to the current user's session. Keep HA
permissions appropriate for each user and never put tokens or camera passwords
in card configuration, public files or issue reports.
