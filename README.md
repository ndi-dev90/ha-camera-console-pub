# Home Assistant Camera Console

Camera Console adds a camera preview card to existing Home Assistant
dashboards. Open the card to view the stream and the controls you have
paired in the integration wizard.

## Installation

In HACS, open **Custom repositories**, add
`https://github.com/ndi-dev90/ha-camera-console-pub` and select
**Integration**. Install Camera Console, then follow the restart instructions.
In Home Assistant, open **Settings → Devices & services → Add integration**
and select **Camera Console**.

Select your existing cameras and review the controls for each one. Add a
**Camera Console** card to an existing dashboard and choose a configured
camera. See [installation](docs/installation.md) and
[configuration](docs/configuration.md).

## Movement

ONVIF cameras can use the optional ONVIF adapter. Cameras exposing four
directional HA buttons can use the paired-button adapter. Xiaomi Camera
Native documents directional buttons for the Xiaomi 360 2K Pro. That
community integration must be installed and configured separately.
Review its authentication and compatibility before installation.

Opening the console never powers on or moves a camera. Button movement
sends one step at a time. A step already sent cannot be cancelled.

## Troubleshooting

See [troubleshooting](docs/troubleshooting.md) and the
[privacy boundary](docs/architecture/privacy.md). Physical camera behavior
depends on the installed camera integration and firmware.

Licensed under [Apache-2.0](LICENSE).
